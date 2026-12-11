"use server";

import { connectDB } from "@/lib/db";

import { getSession } from "@/lib/get-session";
import { revalidatePath } from "next/cache";
import Application from "../../models/application";

export type CreateApplicationState = {
  success: boolean;
  message: string;
};

export type UpdateApplicationState = {
  success: boolean;
  message: string;
};

const allowedStatuses = [
  "Applied",
  "Under Review",
  "Interview",
  "Offer",
  "Rejected",
];

function validateApplicationData(formData: FormData) {
  const company = String(formData.get("company") ?? "").trim();
  const role = String(formData.get("role") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const status = String(formData.get("status") ?? "Applied");
  const jobUrl = String(formData.get("jobUrl") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!company || !role) {
    return { error: "Company and role are required." };
  }

  if (company.length > 100 || role.length > 150) {
    return { error: "Company or role is too long." };
  }

  if (location.length > 100) {
    return { error: "Location is too long." };
  }

  if (!allowedStatuses.includes(status)) {
    return { error: "Please select a valid status." };
  }

  if (notes.length > 3000 || jobUrl.length > 2048) {
    return { error: "Notes or job URL is too long." };
  }

  if (jobUrl) {
    try {
      const url = new URL(jobUrl);

      if (!["http:", "https:"].includes(url.protocol)) {
        throw new Error("Invalid protocol");
      }
    } catch {
      return {
        error: "Enter a valid URL beginning with http:// or https://.",
      };
    }
  }

  return {
    data: {
      company,
      role,
      location: location || "Not specified",
      status,
      jobUrl,
      notes,
    },
  };
}

export async function createApplication(
  _previousState: CreateApplicationState,
  formData: FormData,
): Promise<CreateApplicationState> {
  const session = await getSession();

  if (!session) {
    return {
      success: false,
      message: "You must be logged in to create an application.",
    };
  }

  const result = validateApplicationData(formData);

  if (result.error) {
    return { success: false, message: result.error };
  }

  try {
    await connectDB();

    await Application.create({
      userId: session.user.id,
      ...result.data,
    });

    revalidatePath("/applications");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: "Application added successfully!",
    };
  } catch (error) {
    console.error("Create application failed:", error);

    return {
      success: false,
      message: "Could not save the application.",
    };
  }
}

export async function updateApplication(
  _previousState: UpdateApplicationState,
  formData: FormData,
): Promise<UpdateApplicationState> {
  const session = await getSession();

  if (!session) {
    return {
      success: false,
      message: "You must be logged in to update an application.",
    };
  }

  const applicationId = String(formData.get("applicationId") ?? "").trim();

  if (!/^[a-f\d]{24}$/i.test(applicationId)) {
    return {
      success: false,
      message: "Invalid application ID.",
    };
  }

  const result = validateApplicationData(formData);

  if (result.error) {
    return { success: false, message: result.error };
  }

  try {
    await connectDB();

    const updatedApplication = await Application.findOneAndUpdate(
      {
        _id: applicationId,
        userId: session.user.id,
      },
      {
        $set: result.data,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedApplication) {
      return {
        success: false,
        message:
          "Application not found or you don't have permission to edit it.",
      };
    }

    revalidatePath("/applications");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: "Application updated successfully!",
    };
  } catch (error) {
    console.error("Update application failed:", error);

    return {
      success: false,
      message: "Could not update the application.",
    };
  }
}

export async function deleteApplication(
  applicationId: string
): Promise<{ success: boolean; message: string }> {
  const session = await getSession();

  if (!session) {
    return {
      success: false,
      message: "You must be logged in to delete an application.",
    };
  }

  if (!/^[a-f\d]{24}$/i.test(applicationId)) {
    return {
      success: false,
      message: "Invalid application ID.",
    };
  }

  try {
    await connectDB();

    const deletedApplication = await Application.findOneAndDelete({
      _id: applicationId,
      userId: session.user.id,
    });

    if (!deletedApplication) {
      return {
        success: false,
        message: "Application not found or you don't have permission to delete it.",
      };
    }

    revalidatePath("/applications");
    revalidatePath("/dashboard");

    return {
      success: true,
      message: "Application deleted successfully!",
    };
  } catch (error) {
    console.error("Delete application failed:", error);

    return {
      success: false,
      message: "Could not delete the application.",
    };
  }
}