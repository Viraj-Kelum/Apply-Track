
import Link from "next/link";
import { Suspense } from "react";
import {
  BriefcaseBusiness,
  CalendarDays,
  ChartNoAxesCombined,
  CirclePlus,
  LayoutDashboard,
  Settings,
  Target,
} from "lucide-react";

import { redirect } from "next/navigation";
import { getSession } from "@/lib/get-session";
import { getDashBoardStats } from "@/lib/dashboard-service";

async function DashboardContent() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const dashboard = await getDashBoardStats();

  const stats = [
    {
      label: "Total Applications",
      value: dashboard.totalApplications.toString(),
      description: "Applications tracked",
      icon: BriefcaseBusiness,
    },
    {
      label: "Interviews",
      value: dashboard.interviews.toString(),
      description: "Interview opportunities",
      icon: CalendarDays,
    },
    {
      label: "Offers",
      value: dashboard.offers.toString(),
      description: "Offers received",
      icon: Target,
    },
    {
      label: "Response Rate",
      value: `${dashboard.responseRate}%`,
      description: "Based on tracked applications",
      icon: ChartNoAxesCombined,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-800 bg-slate-950 p-6 md:block">
        <Link href="/dashboard" className="text-2xl font-bold tracking-tight">
          Apply<span className="text-blue-500">Track</span>
        </Link>

        <nav className="mt-10 space-y-2">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg bg-blue-600/15 px-3 py-2.5 text-blue-400"
          >
            <LayoutDashboard size={19} />
            Dashboard
          </Link>

          <Link
            href="/applications"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-400 hover:bg-slate-900 hover:text-white"
          >
            <BriefcaseBusiness size={19} />
            Applications
          </Link>

          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-400 hover:bg-slate-900 hover:text-white"
          >
            <Settings size={19} />
            Settings
          </Link>
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-xl border border-slate-800 p-4">
          <p className="text-sm font-medium">Keep moving forward</p>
          <p className="mt-1 text-xs text-slate-400">
            Every application is a step toward your next opportunity.
          </p>
        </div>
      </aside>

      <div className="md:pl-64">
        <header className="flex h-16 items-center justify-between border-b border-slate-800 px-5 md:px-8">
          <div>
            <p className="text-sm text-slate-400">Workspace</p>
            <p className="font-medium">My job search</p>
          </div>

          <Link
            href="/applications/new"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium hover:bg-blue-500"
          >
            <CirclePlus size={17} />
            <span>New application</span>
          </Link>
        </header>

        <main className="space-y-8 p-5 md:p-8">
          <section>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="mt-2 text-slate-400">
              Track your progress and keep your job search organized.
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <article
                  key={stat.label}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-400">{stat.label}</p>
                    <Icon size={19} className="text-blue-400" />
                  </div>

                  <p className="mt-4 text-3xl font-semibold">{stat.value}</p>
                  <p className="mt-2 text-xs text-slate-500">
                    {stat.description}
                  </p>
                </article>
              );
            })}
          </section>

          <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 p-5">
              <div>
                <h2 className="font-semibold">Recent applications</h2>
                <p className="mt-1 text-sm text-slate-400">
                  A quick look at your latest activity.
                </p>
              </div>

              <Link
                href="/applications"
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                View all
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900 text-slate-400">
                  <tr>
                    <th className="px-5 py-3 font-medium">Company / Role</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Applied</th>
                  </tr>
                </thead>

                <tbody>
                  {dashboard.recentApplications.length > 0 ? (
                    dashboard.recentApplications.map((application) => (
                      <tr
                        key={application.id}
                        className="border-t border-slate-800"
                      >
                        <td className="px-5 py-4">
                          <p className="font-medium">{application.company}</p>
                          <p className="mt-1 text-xs text-slate-400">
                            {application.role}
                          </p>
                        </td>

                        <td className="px-5 py-4">
                          <span className="rounded-full border border-slate-700 px-2.5 py-1 text-xs">
                            {application.status}
                          </span>
                        </td>

                        <td className="whitespace-nowrap px-5 py-4 text-slate-400">
                          {new Date(application.date).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-5 py-10 text-center text-slate-400"
                      >
                        No applications yet. Create your first application!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950 p-8 text-slate-400">
          Loading dashboard...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
