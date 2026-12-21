import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData, savePortfolioData } from "@/lib/store";
import type { PortfolioData } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getPortfolioData();
  const isAdmin = isAdminAuthenticated();

  if (isAdmin) {
    return NextResponse.json(data);
  }

  // Never expose private contact messages to unauthenticated visitors
  return NextResponse.json({
    ...data,
    projects: data.projects.filter((p) => p.published),
    messages: [],
  });
}

export async function PUT(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const incoming = (await request.json()) as Partial<PortfolioData>;
    const current = await getPortfolioData();

    const updated: PortfolioData = {
      site: incoming.site ?? current.site,
      about: incoming.about ?? current.about,
      skills: incoming.skills ?? current.skills,
      projects: incoming.projects ?? current.projects,
      systems: incoming.systems ?? current.systems,
      experience: incoming.experience ?? current.experience,
      messages: incoming.messages ?? current.messages,
    };

    await savePortfolioData(updated);
    return NextResponse.json({ ok: true, data: updated });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to save portfolio data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
