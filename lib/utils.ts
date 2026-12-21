import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return null;

  const ytWatch = trimmed.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
  if (ytWatch?.[1]) {
    return `https://www.youtube.com/embed/${ytWatch[1]}?autoplay=1`;
  }

  const vimeo = trimmed.match(/vimeo\.com\/(\d+)/);
  if (vimeo?.[1]) {
    return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  }

  return null;
}

export function isVideoFile(url?: string): boolean {
  if (!url) return false;
  return /\.(mp4|webm|ogg)(\?.*)?$/i.test(url.trim());
}

export function extractGithubUsername(githubUrl?: string): string {
  if (!githubUrl) return "dino-2222";
  const match = githubUrl.match(/github\.com\/([^/?#]+)/i);
  return match?.[1] || "dino-2222";
}
