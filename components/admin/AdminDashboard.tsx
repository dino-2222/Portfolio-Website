"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FolderKanban,
  UserCircle2,
  Wrench,
  Cpu,
  History,
  Mail,
  Database,
  LogOut,
  ExternalLink,
  Download,
  Upload,
  CheckCircle2,
} from "lucide-react";
import type { PortfolioData } from "@/lib/types";
import { ProjectsTab } from "./ProjectsTab";
import { SiteAboutTab } from "./SiteAboutTab";
import { SkillsTab } from "./SkillsTab";
import { SystemsTab } from "./SystemsTab";
import { ExperienceTab } from "./ExperienceTab";
import { MessagesTab } from "./MessagesTab";

type TabId =
  | "projects"
  | "site"
  | "skills"
  | "systems"
  | "experience"
  | "messages"
  | "backup";

export function AdminDashboard({
  initialData,
  storageMode,
  onLogout,
}: {
  initialData: PortfolioData;
  storageMode: "redis" | "local";
  onLogout: () => void;
}) {
  const [data, setData] = useState<PortfolioData>(initialData);
  const [activeTab, setActiveTab] = useState<TabId>("projects");
  const [toast, setToast] = useState<string>("");

  const unreadCount = data.messages.filter((m) => !m.read).length;

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  async function persist(next: PortfolioData, label = "Saved changes!") {
    const res = await fetch("/api/portfolio", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(next),
    });
    if (!res.ok) {
      const json = (await res.json()) as { error?: string };
      showToast(json.error || "Failed to save");
      return;
    }
    setData(next);
    showToast(label);
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function importJson(file: File) {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioData;
      await persist(parsed, "Imported backup successfully!");
    } catch {
      showToast("Invalid JSON file");
    }
  }

  const tabs: {
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "site", label: "Site & About", icon: UserCircle2 },
    { id: "skills", label: "Skills", icon: Wrench },
    { id: "systems", label: "Systems", icon: Cpu },
    { id: "experience", label: "Experience", icon: History },
    {
      id: "messages",
      label: "Messages",
      icon: Mail,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    { id: "backup", label: "Backup & Storage", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-background text-white">
      <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-lg font-semibold text-white">
              Portfolio Admin
            </h1>
            <span className="rounded-full border border-border bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-accent">
              {storageMode === "redis" ? "Cloud Redis" : "Local JSON"}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {toast && (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 text-xs text-accent">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {toast}
              </span>
            )}
            <Link href="/" className="btn-outline px-3 py-2 text-xs">
              <ExternalLink className="h-3.5 w-3.5" />
              View Live Site
            </Link>
            <button
              onClick={onLogout}
              className="rounded-xl border border-border px-3 py-2 text-xs text-muted transition-colors hover:border-red-400/50 hover:text-red-400"
            >
              <LogOut className="inline h-3.5 w-3.5 mr-1" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[230px_1fr]">
        <aside className="flex flex-row gap-1.5 overflow-x-auto lg:flex-col">
          {tabs.map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex shrink-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                activeTab === id
                  ? "border border-primary/40 bg-primary/15 text-white"
                  : "border border-transparent text-muted hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="h-4 w-4" />
                {label}
              </span>
              {badge !== undefined && (
                <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-[#0B0F19]">
                  {badge}
                </span>
              )}
            </button>
          ))}
        </aside>

        <main className="min-w-0">
          {activeTab === "projects" && (
            <ProjectsTab
              projects={data.projects}
              onSaveProjects={(projects) =>
                persist({ ...data, projects }, "Projects updated!")
              }
            />
          )}

          {activeTab === "site" && (
            <SiteAboutTab
              site={data.site}
              about={data.about}
              onSave={(site, about) =>
                persist({ ...data, site, about }, "Site & About updated!")
              }
            />
          )}

          {activeTab === "skills" && (
            <SkillsTab
              skills={data.skills}
              onSave={(skills) =>
                persist({ ...data, skills }, "Skills updated!")
              }
            />
          )}

          {activeTab === "systems" && (
            <SystemsTab
              systems={data.systems}
              onSave={(systems) =>
                persist({ ...data, systems }, "Systems updated!")
              }
            />
          )}

          {activeTab === "experience" && (
            <ExperienceTab
              experience={data.experience}
              onSave={(experience) =>
                persist({ ...data, experience }, "Timeline updated!")
              }
            />
          )}

          {activeTab === "messages" && (
            <MessagesTab
              messages={data.messages}
              onMarkRead={async (id, read) => {
                await fetch("/api/messages", {
                  method: "PATCH",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ id, read }),
                });
                setData({
                  ...data,
                  messages: data.messages.map((m) =>
                    m.id === id ? { ...m, read } : m
                  ),
                });
              }}
              onDelete={async (id) => {
                await fetch(`/api/messages?id=${encodeURIComponent(id)}`, {
                  method: "DELETE",
                });
                setData({
                  ...data,
                  messages: data.messages.filter((m) => m.id !== id),
                });
                showToast("Message deleted");
              }}
            />
          )}

          {activeTab === "backup" && (
            <div className="glass-card space-y-6 p-6">
              <div>
                <h2 className="font-heading text-xl font-semibold text-white">
                  Backup &amp; Storage
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Current backend mode:{" "}
                  <strong className="text-white">
                    {storageMode === "redis"
                      ? "Upstash Redis / Vercel KV (Cloud Persistent)"
                      : "Local JSON File (data/portfolio.json)"}
                  </strong>
                </p>
              </div>

              <div className="rounded-xl border border-border bg-white/[0.02] p-4 text-xs leading-relaxed text-muted">
                <p className="font-semibold text-white">
                  Deploying to Vercel?
                </p>
                <p className="mt-1">
                  Locally, all edits are saved directly to{" "}
                  <code className="text-accent">data/portfolio.json</code> and
                  uploaded files go to{" "}
                  <code className="text-accent">public/uploads/</code>. When
                  deployed on Vercel, add{" "}
                  <code className="text-accent">UPSTASH_REDIS_REST_URL</code>{" "}
                  and{" "}
                  <code className="text-accent">UPSTASH_REDIS_REST_TOKEN</code>{" "}
                  in Vercel Environment Variables so admin edits persist in the
                  cloud!
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <button onClick={exportJson} className="btn-primary text-sm">
                  <Download className="h-4 w-4" />
                  Export portfolio.json
                </button>
                <label className="btn-outline cursor-pointer text-sm">
                  <Upload className="h-4 w-4" />
                  Import JSON Backup
                  <input
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) importJson(f);
                    }}
                  />
                </label>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
