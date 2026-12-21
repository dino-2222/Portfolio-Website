import fs from "fs/promises";
import path from "path";
import { defaultPortfolioData } from "./default-data";
import type { PortfolioData } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "portfolio.json");
const REDIS_KEY = "dinesh_portfolio_data_v1";

const GITHUB_REPO = process.env.GITHUB_REPO || "dino-2222/Portfolio-Website";
const GITHUB_BRANCH = process.env.GITHUB_BRANCH || "main";
const GITHUB_FILE_PATH = process.env.GITHUB_FILE_PATH || "data/portfolio.json";

function getRedisConfig() {
  const url =
    process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (url && token) {
    return { url, token };
  }
  return null;
}

function getGitHubToken() {
  return process.env.GITHUB_TOKEN || null;
}

export function getStorageMode(): "redis" | "github" | "local" {
  if (getRedisConfig()) return "redis";
  if (getGitHubToken()) return "github";
  return "local";
}

function mergeWithDefaults(partial: Partial<PortfolioData>): PortfolioData {
  return {
    site: {
      ...defaultPortfolioData.site,
      ...(partial.site || {}),
      social: {
        ...defaultPortfolioData.site.social,
        ...(partial.site?.social || {}),
      },
    },
    about: {
      ...defaultPortfolioData.about,
      ...(partial.about || {}),
    },
    skills: Array.isArray(partial.skills)
      ? partial.skills
      : defaultPortfolioData.skills,
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : defaultPortfolioData.projects,
    systems: Array.isArray(partial.systems)
      ? partial.systems
      : defaultPortfolioData.systems,
    experience: Array.isArray(partial.experience)
      ? partial.experience
      : defaultPortfolioData.experience,
    messages: Array.isArray(partial.messages) ? partial.messages : [],
  };
}

async function commitPortfolioToGitHub(data: PortfolioData): Promise<void> {
  const token = getGitHubToken();
  if (!token) {
    throw new Error("GITHUB_TOKEN is not configured");
  }

  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
  };
  const apiUrl = `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_FILE_PATH}`;

  // Fetch the current file SHA (required by GitHub to update an existing file)
  const existingRes = await fetch(`${apiUrl}?ref=${GITHUB_BRANCH}`, {
    headers,
    cache: "no-store",
  });
  const sha = existingRes.ok ? (await existingRes.json()).sha : undefined;

  const content = Buffer.from(
    JSON.stringify(data, null, 2) + "\n",
    "utf-8"
  ).toString("base64");

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: "chore: update portfolio.json via admin panel",
      content,
      branch: GITHUB_BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });

  if (!putRes.ok) {
    const err = await putRes.text();
    throw new Error(`Failed to save to GitHub (${putRes.status}): ${err}`);
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const redis = getRedisConfig();
  if (redis) {
    try {
      const res = await fetch(`${redis.url}/get/${REDIS_KEY}`, {
        headers: { Authorization: `Bearer ${redis.token}` },
        cache: "no-store",
      });
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null };
        if (json.result) {
          const parsed = JSON.parse(json.result) as Partial<PortfolioData>;
          return mergeWithDefaults(parsed);
        }
      }
      // Seed Redis with defaults if empty
      await savePortfolioData(defaultPortfolioData);
      return defaultPortfolioData;
    } catch {
      return defaultPortfolioData;
    }
  }

  // Local JSON file storage (also reads the bundled file on Vercel)
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return mergeWithDefaults(parsed);
  } catch {
    try {
      await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(defaultPortfolioData, null, 2),
        "utf-8"
      );
    } catch {
      // Ignore write error on read-only filesystems
    }
    return defaultPortfolioData;
  }
}

export async function savePortfolioData(data: PortfolioData): Promise<void> {
  const redis = getRedisConfig();
  if (redis) {
    const res = await fetch(`${redis.url}/set/${REDIS_KEY}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redis.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      throw new Error("Failed to save portfolio data to Redis");
    }
    return;
  }

  if (getGitHubToken()) {
    await commitPortfolioToGitHub(data);
    return;
  }

  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}
