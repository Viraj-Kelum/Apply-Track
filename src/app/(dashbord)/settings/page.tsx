import { getSession } from "@/lib/get-session";
import EditProfileForm from "./EditProfileForm";
import LogoutButton from "./LogoutButton";

export default async function SettingPage() {
    const session = await getSession();

    if (!session) {
        return null;
    }

    const user = session.user;

    return (
        <div className="mx-auto max-w-4xl space-y-8">
            <div className="">
                <h1 className="text-3xl font-bold tracking-tight">Setting</h1>
                <p className="mt-2 text-slate-400">Manage your account and preference</p>
            </div>
            <section className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
                <div className="mb-6">
                    <h2 className="text-lg font-semibold">Account Information</h2>
                    <p className="mt-1 text-sm text-slate-400">your registered account details </p>
                </div>
                <div className="space-y-5">
                    <div>
                        <p className="text-sm text-slate-400">Full Name</p>
                        <p>{user.name || "Not provided"}</p>
                    </div>
                </div>
                <div>
                    <p className="text-sm text-slate-400">Email Address</p>
                    <p className="mt-1 font-medium">
                        {user.email}
                    </p>
                </div>
            </section>
            <EditProfileForm initialName={user.name || ""}/>
            <section className="rounded-xl border border-red-500/20 bg-slate-900/40 p-6">
  <h2 className="text-lg font-semibold">Sign Out</h2>

  <p className="mb-5 mt-1 text-sm text-slate-400">
    Sign out of your ApplyTrack account on this device.
  </p>

  <LogoutButton />
</section>
        </div>
    )
}