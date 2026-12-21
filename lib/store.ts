import fs from "fs/promises";
import path from "path";
import { defaultPortfolioData } from "./default-data";
import type { PortfolioData } from "./types";

const DATA_FILE = path.join(process.cwd(), "data", "portfolio.json");
const REDIS_KEY = "dinesh_portfolio_data_v1";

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

export function getStorageMode(): "redis" | "local" {
  return getRedisConfig() ? "redis" : "local";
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

  // Local JSON file storage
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

  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}
