"use client";

import { Mail, Trash2, Check } from "lucide-react";
import type { ContactMessage } from "@/lib/types";

export function MessagesTab({
  messages,
  onMarkRead,
  onDelete,
}: {
  messages: ContactMessage[];
  onMarkRead: (id: string, read: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-xl font-semibold text-white">
          Contact Inbox ({messages.length})
        </h2>
        <p className="text-sm text-muted">
          Messages submitted through your portfolio contact form.
        </p>
      </div>

      {messages.length === 0 ? (
        <div className="glass-card p-10 text-center text-sm text-muted">
          No messages yet. Submissions from the Contact section will appear
          here.
        </div>
      ) : (
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`glass-card p-5 ${
                msg.read ? "opacity-75" : "border-primary/40"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-heading text-base font-semibold text-white">
                      {msg.name}
                    </h3>
                    {!msg.read && (
                      <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-primary">
                        New
                      </span>
                    )}
                  </div>
                  <a
                    href={`mailto:${msg.email}`}
                    className="mt-0.5 inline-flex items-center gap-1 text-xs text-accent hover:underline"
                  >
                    <Mail className="h-3 w-3" />
                    {msg.email}
                  </a>
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-muted">
                    {new Date(msg.createdAt).toLocaleString()}
                  </span>
                  <button
                    onClick={() => onMarkRead(msg.id, !msg.read)}
                    title={msg.read ? "Mark unread" : "Mark read"}
                    className="rounded-lg border border-border p-1.5 text-muted hover:text-white"
                  >
                    <Check className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onDelete(msg.id)}
                    title="Delete message"
                    className="rounded-lg border border-border p-1.5 text-muted hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
