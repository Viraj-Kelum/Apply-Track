"use client";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function LogoutButton() {

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    async function handleLogout() {
        setLoading(true);
        setError("");

        try {
            const { error: logoutError } = await authClient.signOut();

            if (logoutError) {
                setError(logoutError.message || "");
                return;
            }

            router.replace("/login");
            router.refresh();
            
        } catch (error) {

            setError("Something went wrong. Please try again");

        }finally{
            setLoading(false);
        }


    }

    return (
        <div className="space-y-3">
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button type="button" onClick={handleLogout} disabled={loading} className="rounded-lg border border-red-500/30 bg">
                {loading ?"Logging out" :"Log Out"}
            </button>
        </div>
    )



}