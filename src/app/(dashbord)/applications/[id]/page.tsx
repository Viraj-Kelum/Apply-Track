import { getApplicationById } from "@/lib/application-service";
import { getSession } from "@/lib/get-session";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  ExternalLink,
  MapPin,
  StickyNote,
} from "lucide-react";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import EditApplicationModal from "../EditApplicationModal";

type ApplicationDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const statusStyles: Record<string, string> = {
  Applied: "bg-blue-500/10 text-blue-400 ring-blue-500/20",
  "Under Review": "bg-amber-500/10 text-amber-400 ring-amber-500/20",
  Interview: "bg-violet-500/10 text-violet-400 ring-violet-500/20",
  Offer: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20",
  Rejected: "bg-red-500/10 text-red-400 ring-red-500/20",
};

export default async function ApplicationDetailsPage({
  params,
}: ApplicationDetailsPageProps) {
  const { id } = await params;

  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const application = await getApplicationById(id, session.user.id);

  if (!application) {
    notFound();
  }

  const editableApplication = {
    ...application,
    date: application.appliedAt,
  };

  const formattedDate = new Date(application.appliedAt).toLocaleDateString(
    "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-6 text-white sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl space-y-8 pb-10">
        <div>
          <Link
            href="/applications"
            className="inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            Back to applications
          </Link>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-gradient-to-br from-[#182338] to-[#111827] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05]">
                <BriefcaseBusiness size={26} className="text-blue-400" />
              </div>

              <div>
                <p className="mb-2 text-sm text-gray-400">
                  Application details
                </p>

                <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {application.company}
                </h1>

                <p className="mt-2 text-base text-gray-400">
                  {application.role}
                </p>
              </div>
            </div>

            <span
              className={`inline-flex w-fit items-center rounded-full px-4 py-2 text-sm font-medium ring-1 ${
                statusStyles[application.status] ??
                "bg-gray-500/10 text-gray-400 ring-gray-500/20"
              }`}
            >
              {application.status}
            </span>

            <div className="">
              <EditApplicationModal application={editableApplication} />
            </div>
          </div>
        </div>

        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Application information
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Important information about this job application.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                <MapPin size={19} className="text-blue-400" />
              </div>

              <p className="text-sm text-gray-500">Location</p>
              <p className="mt-2 font-medium text-white">
                {application.location || "Not specified"}
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10">
                <CalendarDays size={19} className="text-violet-400" />
              </div>

              <p className="text-sm text-gray-500">Applied date</p>
              <p className="mt-2 font-medium text-white">{formattedDate}</p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#111827] p-5">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                <BriefcaseBusiness size={19} className="text-emerald-400" />
              </div>

              <p className="text-sm text-gray-500">Current status</p>
              <p className="mt-2 font-medium text-white">
                {application.status}
              </p>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
              <ExternalLink size={19} className="text-blue-400" />
            </div>

            <div>
              <h2 className="font-semibold text-white">Job posting</h2>
              <p className="text-sm text-gray-500">
                Original job application link
              </p>
            </div>
          </div>

          {application.jobUrl ? (
            <a
              href={application.jobUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-lg border border-white/[0.08] bg-white/[0.02] p-4 transition hover:border-blue-500/30 hover:bg-blue-500/[0.04]"
            >
              <span className="break-all text-sm text-blue-400">
                {application.jobUrl}
              </span>

              <ArrowUpRight
                size={18}
                className="shrink-0 text-gray-500 transition group-hover:text-blue-400"
              />
            </a>
          ) : (
            <p className="rounded-lg border border-dashed border-white/10 p-4 text-sm text-gray-500">
              No job posting URL was provided.
            </p>
          )}
        </section>

        <section className="rounded-xl border border-white/[0.08] bg-[#111827] p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
              <StickyNote size={19} className="text-amber-400" />
            </div>

            <div>
              <h2 className="font-semibold text-white">Application notes</h2>
              <p className="text-sm text-gray-500">
                Your personal notes and reminders
              </p>
            </div>
          </div>

          <div className="min-h-24 rounded-lg border border-white/[0.06] bg-white/[0.02] p-4">
            <p className="whitespace-pre-wrap text-sm leading-7 text-gray-300">
              {application.notes || "No notes have been added yet."}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
