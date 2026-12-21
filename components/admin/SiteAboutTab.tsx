"use client";

import { useState } from "react";
import { Upload, Save } from "lucide-react";
import type { AboutConfig, SiteConfig } from "@/lib/types";

export function SiteAboutTab({
  site,
  about,
  onSave,
}: {
  site: SiteConfig;
  about: AboutConfig;
  onSave: (nextSite: SiteConfig, nextAbout: AboutConfig) => Promise<void>;
}) {
  const [s, setS] = useState<SiteConfig>(site);
  const [a, setA] = useState<AboutConfig>(about);
  const [rolesText, setRolesText] = useState(site.roles.join("\n"));
  const [focusText, setFocusText] = useState(about.focusAreas.join(", "));
  const [uploading, setUploading] = useState(false);

  async function uploadAsset(file: File, target: "profile" | "resume") {
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const json = (await res.json()) as { url?: string };
      if (res.ok && json.url) {
        if (target === "profile") setA({ ...a, profileImage: json.url });
        else setS({ ...s, resumeUrl: json.url });
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleSave() {
    await onSave(
      {
        ...s,
        roles: rolesText
          .split("\n")
          .map((r) => r.trim())
          .filter(Boolean),
      },
      {
        ...a,
        focusAreas: focusText
          .split(",")
          .map((f) => f.trim())
          .filter(Boolean),
      }
    );
  }

  return (
    <div className="space-y-8">
      <div className="glass-card space-y-5 p-6">
        <h2 className="font-heading text-lg font-semibold text-white">
          Hero &amp; Site Settings
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-muted">Full Name</label>
            <input
              type="text"
              value={s.name}
              onChange={(e) => setS({ ...s, name: e.target.value })}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              Primary Role (SEO title)
            </label>
            <input
              type="text"
              value={s.role}
              onChange={(e) => setS({ ...s, role: e.target.value })}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              Availability Badge
            </label>
            <input
              type="text"
              value={s.availabilityBadge}
              onChange={(e) =>
                setS({ ...s, availabilityBadge: e.target.value })
              }
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">Location</label>
            <input
              type="text"
              value={s.location}
              onChange={(e) => setS({ ...s, location: e.target.value })}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              Typing Roles (one per line)
            </label>
            <textarea
              rows={3}
              value={rolesText}
              onChange={(e) => setRolesText(e.target.value)}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">Tagline</label>
            <textarea
              rows={3}
              value={s.tagline}
              onChange={(e) => setS({ ...s, tagline: e.target.value })}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-muted">Email</label>
            <input
              type="email"
              value={s.email}
              onChange={(e) => setS({ ...s, email: e.target.value })}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              Resume PDF URL
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={s.resumeUrl}
                onChange={(e) => setS({ ...s, resumeUrl: e.target.value })}
                className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
              />
              <label className="btn-outline cursor-pointer px-3 py-2 text-xs">
                <Upload className="h-3.5 w-3.5" />
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  disabled={uploading}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadAsset(f, "resume");
                  }}
                />
              </label>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              GitHub URL
            </label>
            <input
              type="text"
              value={s.social.github}
              onChange={(e) =>
                setS({ ...s, social: { ...s.social, github: e.target.value } })
              }
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              LinkedIn URL
            </label>
            <input
              type="text"
              value={s.social.linkedin}
              onChange={(e) =>
                setS({
                  ...s,
                  social: { ...s.social, linkedin: e.target.value },
                })
              }
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
        </div>
      </div>

      <div className="glass-card space-y-5 p-6">
        <h2 className="font-heading text-lg font-semibold text-white">
          About Section
        </h2>

        <div>
          <label className="mb-1.5 block text-xs text-muted">
            Profile Photo URL
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={a.profileImage}
              onChange={(e) => setA({ ...a, profileImage: e.target.value })}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
            <label className="btn-outline cursor-pointer px-3 py-2 text-xs">
              <Upload className="h-3.5 w-3.5" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploading}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadAsset(f, "profile");
                }}
              />
            </label>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-muted">Bio</label>
          <textarea
            rows={4}
            value={a.bio}
            onChange={(e) => setA({ ...a, bio: e.target.value })}
            className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              Education Title
            </label>
            <input
              type="text"
              value={a.educationTitle}
              onChange={(e) => setA({ ...a, educationTitle: e.target.value })}
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              Education Subtitle
            </label>
            <input
              type="text"
              value={a.educationSubtitle}
              onChange={(e) =>
                setA({ ...a, educationSubtitle: e.target.value })
              }
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-muted">
            Education Description
          </label>
          <textarea
            rows={2}
            value={a.educationDescription}
            onChange={(e) =>
              setA({ ...a, educationDescription: e.target.value })
            }
            className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-muted">
            Career Objective
          </label>
          <textarea
            rows={2}
            value={a.careerDescription}
            onChange={(e) => setA({ ...a, careerDescription: e.target.value })}
            className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-muted">
            Focus Areas (comma-separated)
          </label>
          <input
            type="text"
            value={focusText}
            onChange={(e) => setFocusText(e.target.value)}
            className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={handleSave} className="btn-primary text-sm">
          <Save className="h-4 w-4" />
          Save Site &amp; About
        </button>
      </div>
    </div>
  );
}
