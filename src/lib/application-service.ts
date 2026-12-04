
import Application from "@/app/models/application";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/get-session";


export async function getApplications() {
  const session = await getSession();

  if (!session) {
    throw new Error("Unauthorized");
  }

  await connectDB();

  const applications = await Application.find({
    userId: session.user.id,
  })
    .sort({ createdAt: -1 })
    .lean();

  return applications.map((application) => ({
    id: application._id.toString(),
    company: application.company,
    role: application.role,
    location: application.location,
    status: application.status,
    date: application.appliedAt.toISOString(),
    jobUrl: application.jobUrl ?? "",
    notes: application.notes ?? "",
  }));
  
}

export async function getApplicationById(id: string, userId: string) {
  if (!/^[a-f\d]{24}$/i.test(id)) {
    return null;
  }

  await connectDB();

  const application = await Application.findOne({
    _id: id,
    userId,
  }).lean();

  if (!application) {
    return null;
  }

  return {
    id: application._id.toString(),
    company: application.company,
    role: application.role,
    location: application.location,
    status: application.status,
    appliedAt: application.appliedAt.toISOString(),
    jobUrl: application.jobUrl ?? "",
    notes: application.notes ?? "",
  };
}