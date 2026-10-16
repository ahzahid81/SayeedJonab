"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function AdminLogout() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    setLoading(true);

    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });

      router.push("/login");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-emerald-50 px-5 py-2.5 text-sm font-bold text-emerald-800 transition hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
    >
      <LogOut size={16} />
      {loading ? "Signing out..." : "Logout"}
    </button>
  );
}
