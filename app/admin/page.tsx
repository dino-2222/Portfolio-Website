"use client";

import { useEffect, useState } from "react";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import type { PortfolioData } from "@/lib/types";

export default function AdminPage() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [usingDefaultPassword, setUsingDefaultPassword] = useState(false);
  const [storageMode, setStorageMode] = useState<"redis" | "local">("local");
  const [data, setData] = useState<PortfolioData | null>(null);

  async function loadSessionAndData() {
    setLoading(true);
    try {
      const meRes = await fetch("/api/auth/me", { cache: "no-store" });
      const me = (await meRes.json()) as {
        authenticated: boolean;
        usingDefaultPassword: boolean;
        storageMode: "redis" | "local";
      };
      setAuthenticated(me.authenticated);
      setUsingDefaultPassword(me.usingDefaultPassword);
      setStorageMode(me.storageMode);

      if (me.authenticated) {
        const portRes = await fetch("/api/portfolio", { cache: "no-store" });
        const portData = (await portRes.json()) as PortfolioData;
        setData(portData);
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadSessionAndData();
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setAuthenticated(false);
    setData(null);
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-9 w-9 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!authenticated || !data) {
    return (
      <AdminLogin
        usingDefaultPassword={usingDefaultPassword}
        onSuccess={loadSessionAndData}
      />
    );
  }

  return (
    <AdminDashboard
      initialData={data}
      storageMode={storageMode}
      onLogout={handleLogout}
    />
  );
}
