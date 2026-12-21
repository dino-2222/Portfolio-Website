import { NextResponse } from "next/server";
import { getPortfolioData } from "@/lib/store";
import { extractGithubUsername } from "@/lib/utils";

export const dynamic = "force-dynamic";

type GithubRepo = {
  name: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  html_url: string;
  fork: boolean;
  updated_at: string;
};

const LANGUAGE_COLORS: Record<string, string> = {
  "C#": "#4F9DFF",
  "C++": "#38BDF8",
  TypeScript: "#3178C6",
  JavaScript: "#F7DF1E",
  ShaderLab: "#70B8FF",
  HLSL: "#70B8FF",
  Python: "#3572A5",
  Other: "#94A3B8",
};

export async function GET() {
  const data = await getPortfolioData();
  const username = extractGithubUsername(data.site.social.github);

  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "User-Agent": "dinesh-gaur-portfolio",
    };

    const [userRes, reposRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate: 600 },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=30`,
        {
          headers,
          next: { revalidate: 600 },
        }
      ),
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
        { next: { revalidate: 600 } }
      ).catch(() => null),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error("GitHub API rate-limited or unavailable");
    }

    let contributions: { date: string; count: number; level: number }[] = [];
    let totalContributions = 0;
    if (contribRes && contribRes.ok) {
      const contribJson = (await contribRes.json()) as {
        total?: { lastYear?: number };
        contributions?: { date: string; count: number; level: number }[];
      };
      contributions = contribJson.contributions ?? [];
      totalContributions =
        contribJson.total?.lastYear ??
        contributions.reduce((sum, d) => sum + d.count, 0);
    }

    const userJson = (await userRes.json()) as {
      public_repos: number;
      followers: number;
      following: number;
    };
    const reposJson = (await reposRes.json()) as GithubRepo[];

    const ownRepos = reposJson
      .filter((r) => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4)
      .map((r) => ({
        name: r.name,
        description: r.description || "No description provided.",
        stars: r.stargazers_count,
        forks: r.forks_count,
        language: r.language || "Code",
        url: r.html_url,
      }));

    // Compute language distribution across repos
    const langCounts: Record<string, number> = {};
    let total = 0;
    for (const repo of reposJson) {
      if (repo.language) {
        langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
        total++;
      }
    }

    const languages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, count]) => ({
        name,
        percentage: total > 0 ? Math.round((count / total) * 100) : 25,
        color: LANGUAGE_COLORS[name] || "#70B8FF",
      }));

    const totalStars = reposJson.reduce(
      (sum, r) => sum + r.stargazers_count,
      0
    );

    return NextResponse.json({
      live: true,
      username,
      contributions,
      totalContributions,
      repos: ownRepos,
      languages:
        languages.length > 0
          ? languages
          : [{ name: "C#", percentage: 100, color: "#4F9DFF" }],
      stats: [
        { label: "Public Repositories", value: userJson.public_repos },
        { label: "Total Stars", value: totalStars },
        { label: "Followers", value: userJson.followers },
      ],
    });
  } catch {
    return NextResponse.json({
      live: false,
      username,
      repos: [
        {
          name: "endless-cube-runner",
          description:
            "Procedural endless runner built in Unity with object pooling.",
          stars: 12,
          forks: 3,
          language: "C#",
          url: data.site.social.github,
        },
        {
          name: "ai-enemy-system",
          description:
            "Reusable behavior-tree + utility AI framework for Unity.",
          stars: 24,
          forks: 6,
          language: "C#",
          url: data.site.social.github,
        },
        {
          name: "shadow-prince",
          description:
            "2.5D action-adventure prototype — in active development.",
          stars: 8,
          forks: 1,
          language: "C#",
          url: data.site.social.github,
        },
      ],
      languages: [
        { name: "C#", percentage: 68, color: "#4F9DFF" },
        { name: "C++", percentage: 20, color: "#38BDF8" },
        { name: "ShaderLab", percentage: 7, color: "#70B8FF" },
        { name: "Other", percentage: 5, color: "#94A3B8" },
      ],
      stats: [
        { label: "Public Repositories", value: 18 },
        { label: "Total Stars", value: 44 },
        { label: "Contributions This Year", value: 412 },
      ],
    });
  }
}
