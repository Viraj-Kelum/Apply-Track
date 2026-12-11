"use client";

import { useEffect, useState, useActionState } from "react";
import { Pencil, X } from "lucide-react";
import { updateApplication, type UpdateApplicationState } from "./actions";
import type { Application } from "./ApplicationsTable";
import { useRouter } from "next/navigation";

const initialState: UpdateApplicationState = {
  success: false,
  message: "",
};

const statuses = [
  "All",
  "Applied",
  "Under Review",
  "Interview",
  "Offer",
  "Rejected",
];

export default function EditApplicationModal({ application }: { application: Application }) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const [state, formAction, isPending] = useActionState(
    updateApplication,
    initialState,
  );

  useEffect(() => {
  if (state.success) {
    setIsOpen(false);
    router.refresh();
  }
}, [state, router]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300 hover:border-blue-500 hover:text-blue-400"
      >
        <Pencil size={14} />
        Edit
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4">
          <div className="my-auto w-full max-w-lg rounded-xl border border-slate-800 bg-slate-950 p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold">Edit application</h2>
                <p className="mt-1 text-sm text-slate-400">
                  Update your application details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form action={formAction} className="space-y-4">
              <input
                type="hidden"
                name="applicationId"
                value={application.id}
              />

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Company *
                </label>
                <input
                  name="company"
                  defaultValue={application.company}
                  required
                  maxLength={100}
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Job role *
                </label>
                <input
                  name="role"
                  defaultValue={application.role}
                  required
                  maxLength={150}
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Location
                </label>
                <input
                  name="location"
                  defaultValue={application.location}
                  maxLength={100}
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Status
                </label>
                <select
                  name="status"
                  defaultValue={application.status}
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  {statuses
                    .filter((status) => status !== "All")
                    .map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Job URL
                </label>
                <input
                  name="jobUrl"
                  type="url"
                  defaultValue={application.jobUrl}
                  placeholder="https://example.com/job"
                  className="w-full rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Notes
                </label>
                <textarea
                  name="notes"
                  defaultValue={application.notes}
                  rows={3}
                  maxLength={3000}
                  placeholder="Additional notes..."
                  className="w-full resize-none rounded-lg border border-slate-800 bg-slate-900 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {state.message && !state.success && (
                <p className="text-sm text-red-400">{state.message}</p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-900"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
