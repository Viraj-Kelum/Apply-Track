import { getSession } from "@/lib/get-session";
import { connectDB } from "./db";
import Application from "@/app/models/application";

export async function getDashBoardStats() {
    const session = await getSession();

    if (!session) {
        throw new Error("Unauthorized");
    }

    await connectDB();

    const userId = session.user.id;

    const [
        totalApplications,
        interviews,
        offers,
        respondedApplications,
        recentApplications,
    ] = await Promise.all([
        Application.countDocuments({ userId }),

        Application.countDocuments({
            userId,
            status: "Interview",
        }),

        Application.countDocuments({
            userId,
            status: "Offer",
        }),

        Application.countDocuments({
            userId,
            status: { $in: ["Under Review", "Interview", "Offer", "Rejected"] },
        }),

        Application.find({ userId }).sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    const responseRate =
        totalApplications === 0
            ? 0
            : Number(((respondedApplications / totalApplications) * 100).toFixed(1));

    return {
        totalApplications,
        interviews,
        offers,
        responseRate,
        recentApplications: recentApplications.map((application) => ({
            id: application._id.toString(),
            company: application.company,
            role: application.role,
            status: application.status,
            date: application.appliedAt.toISOString(),
        }))
    }
}
