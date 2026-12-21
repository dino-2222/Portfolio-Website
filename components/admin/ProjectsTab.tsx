"use client";

import { useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  Upload,
  X,
} from "lucide-react";
import type { Project, ProjectStatus } from "@/lib/types";

function emptyProject(order: number): Project {
  return {
    id: "",
    title: "",
    status: "in-development",
    category: "Unity",
    summary: "",
    description: "",
    image: "/images/placeholder-project-1.svg",
    gallery: [],
    tech: ["Unity", "C#"],
    features: [],
    github: "",
    demo: "",
    video: "",
    published: true,
    featured: false,
    order,
  };
}

export function ProjectsTab({
  projects,
  onSaveProjects,
}: {
  projects: Project[];
  onSaveProjects: (next: Project[]) => Promise<void>;
}) {
  const [editing, setEditing] = useState<Project | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [techInput, setTechInput] = useState("");
  const [featuresInput, setFeaturesInput] = useState("");
  const [galleryInput, setGalleryInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const sorted = [...projects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  function openNew() {
    const fresh = emptyProject(projects.length + 1);
    setEditing(fresh);
    setIsNew(true);
    setTechInput(fresh.tech.join(", "));
    setFeaturesInput("");
    setGalleryInput("");
    setUploadError("");
  }

  function openEdit(p: Project) {
    setEditing({ ...p });
    setIsNew(false);
    setTechInput(p.tech.join(", "));
    setFeaturesInput(p.features.join("\n"));
    setGalleryInput(p.gallery.join("\n"));
    setUploadError("");
  }

  async function handleFileUpload(
    file: File,
    target: "image" | "video" | "gallery"
  ) {
    setUploading(true);
    setUploadError("");
    try {
      const form = new FormData();
      form.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: form });
      const json = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !json.url) {
        throw new Error(json.error || "Upload failed");
      }
      if (!editing) return;
      if (target === "image") {
        setEditing({ ...editing, image: json.url });
      } else if (target === "video") {
        setEditing({ ...editing, video: json.url });
      } else {
        const nextGallery = galleryInput
          ? `${galleryInput}\n${json.url}`
          : json.url;
        setGalleryInput(nextGallery);
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit() {
    if (!editing || !editing.title.trim()) return;

    const finalProject: Project = {
      ...editing,
      id:
        editing.id ||
        editing.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") +
          "-" +
          Date.now().toString(36).slice(-4),
      tech: techInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      features: featuresInput
        .split("\n")
        .map((f) => f.trim())
        .filter(Boolean),
      gallery: galleryInput
        .split("\n")
        .map((g) => g.trim())
        .filter(Boolean),
    };

    const next = isNew
      ? [...projects, finalProject]
      : projects.map((p) => (p.id === finalProject.id ? finalProject : p));

    await onSaveProjects(next);
    setEditing(null);
  }

  async function togglePublished(id: string) {
    const next = projects.map((p) =>
      p.id === id ? { ...p, published: !p.published } : p
    );
    await onSaveProjects(next);
  }

  async function deleteProject(id: string) {
    const next = projects.filter((p) => p.id !== id);
    await onSaveProjects(next);
  }

  async function moveProject(index: number, dir: -1 | 1) {
    const target = index + dir;
    if (target < 0 || target >= sorted.length) return;
    const copy = [...sorted];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    const reordered = copy.map((p, i) => ({ ...p, order: i + 1 }));
    await onSaveProjects(reordered);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-semibold text-white">
            Projects ({projects.length})
          </h2>
          <p className="text-sm text-muted">
            Add, edit, reorder, or hide games on your portfolio.
          </p>
        </div>
        <button onClick={openNew} className="btn-primary text-sm">
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {editing && (
        <div className="glass-card space-y-5 p-6 shadow-glow">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h3 className="font-heading text-lg font-semibold text-white">
              {isNew ? "New Project" : `Edit: ${editing.title}`}
            </h3>
            <button
              onClick={() => setEditing(null)}
              className="rounded-lg border border-border p-1.5 text-muted hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {uploadError && (
            <div className="rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-xs text-red-300">
              {uploadError}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white">
                Title *
              </label>
              <input
                type="text"
                value={editing.title}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
                placeholder="e.g. Neon Drift"
                className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2.5 text-sm text-white outline-none focus:border-primary/60"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white">
                  Status
                </label>
                <select
                  value={editing.status}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      status: e.target.value as ProjectStatus,
                    })
                  }
                  className="w-full rounded-xl border border-border bg-[#0F172A] px-3 py-2.5 text-sm text-white outline-none focus:border-primary/60"
                >
                  <option value="shipped">Shipped</option>
                  <option value="in-development">In Development</option>
                  <option value="prototype">Prototype</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-white">
                  Category Tag
                </label>
                <input
                  type="text"
                  value={editing.category || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, category: e.target.value })
                  }
                  placeholder="Unity · 3D"
                  className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2.5 text-sm text-white outline-none focus:border-primary/60"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white">
              Short Summary
            </label>
            <input
              type="text"
              value={editing.summary}
              onChange={(e) =>
                setEditing({ ...editing, summary: e.target.value })
              }
              placeholder="One-sentence pitch shown on the card"
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2.5 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white">
              Full Description
            </label>
            <textarea
              rows={3}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              placeholder="Detailed overview shown when expanded..."
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2.5 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white">
                Cover Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editing.image}
                  onChange={(e) =>
                    setEditing({ ...editing, image: e.target.value })
                  }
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
                      if (f) handleFileUpload(f, "image");
                    }}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-white">
                Video URL (YouTube, Vimeo, or .mp4)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={editing.video || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, video: e.target.value })
                  }
                  placeholder="https://youtube.com/watch?v=... or /uploads/..."
                  className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
                />
                <label className="btn-outline cursor-pointer px-3 py-2 text-xs">
                  <Upload className="h-3.5 w-3.5" />
                  <input
                    type="file"
                    accept="video/mp4,video/webm"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFileUpload(f, "video");
                    }}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white">
                GitHub URL
              </label>
              <input
                type="text"
                value={editing.github || ""}
                onChange={(e) =>
                  setEditing({ ...editing, github: e.target.value })
                }
                placeholder="https://github.com/dino-2222/..."
                className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white">
                Playable Demo / itch.io URL
              </label>
              <input
                type="text"
                value={editing.demo || ""}
                onChange={(e) =>
                  setEditing({ ...editing, demo: e.target.value })
                }
                placeholder="https://..."
                className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-white">
              Tech Stack (comma-separated)
            </label>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Unity, C#, NavMesh, ScriptableObjects"
              className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-white">
                Key Features (one per line)
              </label>
              <textarea
                rows={4}
                value={featuresInput}
                onChange={(e) => setFeaturesInput(e.target.value)}
                placeholder="Procedural level generation&#10;Object pooling for projectiles"
                className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-xs font-medium text-white">
                  Gallery Image URLs (one per line)
                </label>
                <label className="cursor-pointer text-xs text-primary hover:underline">
                  + Upload image
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) handleFileUpload(f, "gallery");
                    }}
                  />
                </label>
              </div>
              <textarea
                rows={4}
                value={galleryInput}
                onChange={(e) => setGalleryInput(e.target.value)}
                placeholder="/images/placeholder-gallery-1.svg"
                className="w-full rounded-xl border border-border bg-white/[0.03] px-3 py-2 text-sm text-white outline-none focus:border-primary/60"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-4">
            <label className="flex items-center gap-2 text-sm text-white">
              <input
                type="checkbox"
                checked={editing.published}
                onChange={(e) =>
                  setEditing({ ...editing, published: e.target.checked })
                }
                className="h-4 w-4 accent-primary"
              />
              Published (visible on live site)
            </label>

            <div className="flex gap-3">
              <button
                onClick={() => setEditing(null)}
                className="btn-outline px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={uploading}
                className="btn-primary px-5 py-2 text-sm"
              >
                {uploading ? "Uploading..." : "Save Project"}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {sorted.map((project, index) => (
          <div
            key={project.id}
            className="glass-card flex flex-wrap items-center justify-between gap-4 p-4"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-base font-semibold text-white">
                  {project.title}
                </h3>
                <span className="rounded-full border border-border bg-white/5 px-2.5 py-0.5 text-xs text-secondary">
                  {project.status}
                </span>
                {!project.published && (
                  <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-xs text-amber-300">
                    Draft
                  </span>
                )}
              </div>
              <p className="mt-1 truncate text-xs text-muted">
                {project.summary}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => moveProject(index, -1)}
                disabled={index === 0}
                title="Move up"
                className="rounded-lg border border-border p-2 text-muted hover:text-white disabled:opacity-30"
              >
                <ArrowUp className="h-4 w-4" />
              </button>
              <button
                onClick={() => moveProject(index, 1)}
                disabled={index === sorted.length - 1}
                title="Move down"
                className="rounded-lg border border-border p-2 text-muted hover:text-white disabled:opacity-30"
              >
                <ArrowDown className="h-4 w-4" />
              </button>
              <button
                onClick={() => togglePublished(project.id)}
                title={project.published ? "Hide from site" : "Publish"}
                className="rounded-lg border border-border p-2 text-muted hover:text-white"
              >
                {project.published ? (
                  <Eye className="h-4 w-4 text-accent" />
                ) : (
                  <EyeOff className="h-4 w-4" />
                )}
              </button>
              <button
                onClick={() => openEdit(project)}
                title="Edit"
                className="rounded-lg border border-border p-2 text-muted hover:border-primary/50 hover:text-primary"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => deleteProject(project.id)}
                title="Delete"
                className="rounded-lg border border-border p-2 text-muted hover:border-red-400/50 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
