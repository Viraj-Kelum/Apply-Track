
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  BriefcaseBusiness,
  CirclePlus,
  LayoutDashboard,
  Settings,
} from "lucide-react";
import { Suspense } from "react";

import { getSession } from "@/lib/get-session";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-950" />
      }
    >
      <AuthenticatedDashboardLayout>
        {children}
      </AuthenticatedDashboardLayout>
    </Suspense>
  );
}

async function AuthenticatedDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-800 bg-slate-950 p-6 md:block">
        <Link href="/dashboard" className="text-2xl font-bold tracking-tight">
          Apply<span className="text-blue-500">Track</span>
        </Link>

        <nav className="mt-10 space-y-2">
          <Link
            href="/dashboard"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-slate-400 hover:bg-slate-900 hover:text-white"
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

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-slate-800 bg-slate-950 px-2 py-3 md:hidden">
        <Link href="/dashboard" className="flex flex-col items-center gap-1 text-xs text-slate-400">
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <Link href="/applications" className="flex flex-col items-center gap-1 text-xs text-slate-400">
          <BriefcaseBusiness size={20} />
          Applications
        </Link>

        <Link href="/settings" className="flex flex-col items-center gap-1 text-xs text-slate-400">
          <Settings size={20} />
          Settings
        </Link>
      </nav>

      <div className="md:pl-64">
        <header className="flex h-16 items-center justify-between border-b border-slate-800 px-5 md:px-8">
          <div>
            <p className="text-sm text-slate-400">Workspace</p>
            <p className="font-medium">My job search</p>
          </div>

          <Link
            href="/applications"
            className="flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium hover:bg-blue-500"
          >
            <CirclePlus size={17} />
            <span className="hidden sm:inline">New application</span>
            <span className="sm:hidden">Add</span>
          </Link>
        </header>

        <main className="p-5 pb-24 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
