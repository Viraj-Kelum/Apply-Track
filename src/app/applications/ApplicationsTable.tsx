"use client";

import { useEffect, useState, useActionState, useTransition } from "react";
import {
  Search,
  CalendarDays,
  Building2,
  Pencil,
  X,
  Trash2,
} from "lucide-react";
import {
  deleteApplication,
  updateApplication,
  type UpdateApplicationState,
} from "./actions";
import Link from "next/link";
import EditApplicationModal from "./EditApplicationModal";

export type Application = {
  id: string;
  company: string;
  role: string;
  location: string;
  status: string;
  date: string;
  jobUrl: string;
  notes: string;
};

type ApplicationsTableProps = {
  applications: Application[];
};

const statuses = [
  "All",
  "Applied",
  "Under Review",
  "Interview",
  "Offer",
  "Rejected",
];


function getStatusStyle(status: string) {
  switch (status) {
    case "Interview":
      return "border-blue-500/30 bg-blue-500/10 text-blue-400";
    case "Offer":
      return "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
    case "Rejected":
      return "border-red-500/30 bg-red-500/10 text-red-400";
    case "Under Review":
      return "border-amber-500/30 bg-amber-500/10 text-amber-400";
    default:
      return "border-slate-700 bg-slate-800 text-slate-300";
  }
}



function DeleteApplicationButton({ applicationId }: { applicationId: string }) {
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  function handleDelete() {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application? This action cannot be undone.",
    );

    if (!confirmed) return;

    setMessage("");

    startTransition(async () => {
      const result = await deleteApplication(applicationId);

      if (!result.success) {
        setMessage(result.message);
      }
    });
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleDelete}
        disabled={isPending}
        className="inline-flex items-center gap-2 rounded-lg border border-red-500/30 px-3 py-2 text-xs text-red-400 hover:bg-red-500/10 disabled:opacity-50"
      >
        <Trash2 size={14} />
        {isPending ? "Deleting..." : "Delete"}
      </button>

      {message && <p className="mt-2 text-xs text-red-400">{message}</p>}
    </div>
  );
}

export default function ApplicationsTable({
  applications,
}: ApplicationsTableProps) {
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search.toLowerCase()) ||
      application.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || application.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      <div className="relative max-w-md">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
        />
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search company or role..."
          className="w-full rounded-lg border border-slate-800 bg-slate-900 py-3 pl-10 pr-4 text-sm outline-none placeholder:text-slate-500 focus:border-blue-500"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {statuses.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setSelectedStatus(status)}
            className={`rounded-lg border px-3 py-2 text-sm ${selectedStatus === status
              ? "border-blue-500 bg-blue-600 text-white"
              : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
              }`}
          >
            {status}
          </button>
        ))}
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40">
        <div className="flex items-center justify-between border-b border-slate-800 p-5">
          <div>
            <h2 className="font-semibold">All applications</h2>
            <p className="mt-1 text-sm text-slate-400">
              {filteredApplications.length} applications found
            </p>
          </div>
          <Building2 size={20} className="text-slate-400" />
        </div>

        {filteredApplications.length === 0 ? (
          <p className="p-8 text-center text-sm text-slate-400">
            No applications match your search.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="px-5 py-3 font-medium">Company / Role</th>
                  <th className="px-5 py-3 font-medium">Location</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 font-medium">Applied date</th>
                  <th className="px-5 py-3 font-medium">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="border-t border-slate-800 transition-colors hover:bg-slate-800/40"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-start gap-3">
                        <div className="rounded-lg bg-slate-800 p-2">
                          <Building2 size={18} className="text-blue-400" />
                        </div>
                        <div>
                          <p className="font-medium">{application.company}</p>
                          <p className="mt-1 text-xs text-slate-400">
                            {application.role}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-400">
                      {application.location}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-xs ${getStatusStyle(application.status)}`}
                      >
                        {application.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-400">
                      <span className="inline-flex items-center gap-2">
                        <CalendarDays size={15} />
                        {new Date(application.date).toLocaleDateString(
                          "en-GB",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <EditApplicationModal application={application} />

                        <DeleteApplicationButton applicationId={application.id} />
                        <Link
                          href={`/applications/${application.id}`}
                          className="text-blue-400 hover:text-blue-300 transition"
                        >
                          View
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
