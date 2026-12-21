import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getPortfolioData, savePortfolioData } from "@/lib/store";
import type { ContactMessage } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const data = await getPortfolioData();
  return NextResponse.json({ messages: data.messages });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      message?: string;
    };

    const name = body.name?.trim() || "";
    const email = body.email?.trim() || "";
    const message = body.message?.trim() || "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const data = await getPortfolioData();
    const newMessage: ContactMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      name,
      email,
      message,
      createdAt: new Date().toISOString(),
      read: false,
    };

    data.messages.unshift(newMessage);
    await savePortfolioData(data);

    return NextResponse.json({ ok: true, id: newMessage.id }, { status: 201 });
  } catch (err) {
    const msg =
      err instanceof Error ? err.message : "Failed to submit message";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!isAdminAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: string; read?: boolean };
    if (!body.id) {
      return NextResponse.json({ error: "Message id required" }, { status: 400 });
    }

    const data = await getPortfolioData();
    const msg = data.messages.find((m) => m.id === body.id);
    if (!msg) {
      return NextResponse.json({ error: "Message not found" }, { status: 404 });
    }

    msg.read = body.read ?? true;
    await savePortfolioData(data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 });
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
      return NextResponse.json({ error: "Message id required" }, { status: 400 });
    }

    const data = await getPortfolioData();
    data.messages = data.messages.filter((m) => m.id !== id);
    await savePortfolioData(data);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete message" }, { status: 500 });
  }
}
