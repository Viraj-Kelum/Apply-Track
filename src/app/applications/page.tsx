
import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/get-session";
import {
  Search,
  Plus,
  BriefcaseBusiness,
  CalendarDays,
  Building2,
} from "lucide-react";
import ApplicationsTable from "./ApplicationsTable";
import CreateApplicationForm from "./CreateApplicationForm";
import { getApplications } from "@/lib/application-service";
import { connection } from "next/server";
import { Suspense } from "react";



const statuses = [
  "All",
  "Applied",
  "Under Review",
  "Interview",
  "Offer",
  "Rejected",
];

async function ApplicationsContent() {

   const session = await getSession();

  if (!session) {
    redirect("/login");
  }


  await connection();


  const applications = await getApplications();

  return <ApplicationsTable applications={applications} />;
}

export default async function ApplicationsPage() {

  return (
    <main className="min-h-screen bg-slate-950 p-5 text-slate-100 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">

        <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Applications
            </h1>
            <p className="mt-2 text-slate-400">
              Manage and track all your job applications.
            </p>
          </div>

          <Link
            href="/applications/new"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium hover:bg-blue-500"
          >
            <Plus size={18} />
            Add application
          </Link>
        </section>

        <CreateApplicationForm />

        <Suspense
          fallback={
            <div className="rounded-xl border border-slate-800 p-8 text-center text-sm text-slate-400">
              Loading applications...
            </div>
          }
        >
          <ApplicationsContent />
        </Suspense>
      </div>
    </main>
  );
}
