"use client";

import { useActionState } from "react";
import { createApplication, type CreateApplicationState } from "./actions";

const initialState: CreateApplicationState = {
  success: false,
  message: "",
};

const inputClass =
  "w-full rounded-lg border border-white/10 bg-[#111827] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-500 focus:border-blue-500";

export default function CreateApplicationForm() {
  const [state, formAction, isPending] = useActionState(
    createApplication,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="space-y-4 rounded-xl border border-white/10 bg-[#111827] p-5"
    >
      <h2 className="text-lg font-semibold text-white">Add an application</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm text-gray-300">
          Company *
          <input
            name="company"
            required
            maxLength={100}
            placeholder="e.g. Acme Inc."
            className={inputClass}
          />
        </label>

        <label className="space-y-1.5 text-sm text-gray-300">
          Job role *
          <input
            name="role"
            required
            maxLength={150}
            placeholder="e.g. Software Engineer Intern"
            className={inputClass}
          />
        </label>

        <label className="space-y-1.5 text-sm text-gray-300">
          Location
          <input
            name="location"
            maxLength={100}
            placeholder="e.g. Remote"
            className={inputClass}
          />
        </label>

        <label className="space-y-1.5 text-sm text-gray-300">
          Status
          <select name="status" defaultValue="Applied" className={inputClass}>
            <option>Applied</option>
            <option>Under Review</option>
            <option>Interview</option>
            <option>Offer</option>
            <option>Rejected</option>
          </select>
        </label>
      </div>

      <label className="block space-y-1.5 text-sm text-gray-300">
        Job URL
        <input
          name="jobUrl"
          type="url"
          maxLength={2048}
          placeholder="https://..."
          className={inputClass}
        />
      </label>

      <label className="block space-y-1.5 text-sm text-gray-300">
        Notes
        <textarea
          name="notes"
          maxLength={3000}
          rows={3}
          placeholder="Interview details, reminders, or other notes..."
          className={inputClass}
        />
      </label>

      {state.message && (
        <p
          role="status"
          className={
            state.success ? "text-sm text-green-400" : "text-sm text-red-400"
          }
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Add application"}
      </button>
    </form>
  );
}
