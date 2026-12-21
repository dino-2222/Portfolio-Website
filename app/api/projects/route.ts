import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData, savePortfolioData } from "@/lib/store";
import type { Project } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getPortfolioData();
  const isAdmin = isAdminAuthenticated();
  const projects = isAdmin
    ? data.projects
    : data.projects.filter((p) => p.published);
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<Project>;
    if (!body.title?.trim()) {
      return NextResponse.json(
        { error: "Project title is required" },
        { status: 400 }
      );
    }

    const data = await getPortfolioData();
    const slug =
      body.id?.trim() ||
      body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
        "-" +
        Date.now().toString(36).slice(-4);

    const newProject: Project = {
      id: slug,
      title: body.title.trim(),
      status: body.status || "in-development",
      category: body.category || "Unity",
      summary: body.summary || "",
      description: body.description || body.summary || "",
      image: body.image || "/images/placeholder-project-1.svg",
      gallery: Array.isArray(body.gallery) ? body.gallery : [],
      tech: Array.isArray(body.tech) ? body.tech : [],
      features: Array.isArray(body.features) ? body.features : [],
      github: body.github || "",
      demo: body.demo || "",
      video: body.video || "",
      published: body.published ?? true,
      featured: body.featured ?? false,
      order: body.order ?? data.projects.length + 1,
    };

    data.projects.push(newProject);
    await savePortfolioData(data);

    return NextResponse.json({ ok: true, project: newProject }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Project;
    if (!body.id) {
      return NextResponse.json(
        { error: "Project id is required" },
        { status: 400 }
      );
    }

    const data = await getPortfolioData();
    const idx = data.projects.findIndex((p) => p.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    data.projects[idx] = body;
    await savePortfolioData(data);
    return NextResponse.json({ ok: true, project: body });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { error: "Project id is required" },
        { status: 400 }
      );
    }

    const data = await getPortfolioData();
    data.projects = data.projects.filter((p) => p.id !== id);
    await savePortfolioData(data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to delete project";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
