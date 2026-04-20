import { NextResponse } from "next/server";

interface ReleaseInfo {
  version: string;
  url: string;
  filename: string;
  releaseDate: string | null;
}

async function getLatestFromGitHub(): Promise<ReleaseInfo | null> {
  const repo = process.env.GITHUB_REPO; // e.g. "your-org/automator"
  if (!repo) return null;

  try {
    const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 300 }, // cache for 5 minutes
    });

    if (!res.ok) return null;

    const release = await res.json();
    const asset = (release.assets as Array<{ name: string; browser_download_url: string }>).find(
      (a) => a.name.endsWith(".exe")
    );

    if (!asset) return null;

    return {
      version: release.tag_name.replace(/^v/, ""),
      url: asset.browser_download_url,
      filename: asset.name,
      releaseDate: release.published_at,
    };
  } catch {
    return null;
  }
}

export async function GET() {
  // Prefer env-configured URL (set in Vercel environment variables)
  const envUrl = process.env.LATEST_DOWNLOAD_URL;
  const envVersion = process.env.LATEST_VERSION;

  if (envUrl && envVersion) {
    const filename = envUrl.split("/").pop() ?? `Automator-Setup-${envVersion}.exe`;
    return NextResponse.json({
      version: envVersion,
      url: envUrl,
      filename,
      releaseDate: null as string | null,
    } satisfies ReleaseInfo);
  }

  // Fallback: GitHub Releases API
  const release = await getLatestFromGitHub();
  if (release) {
    return NextResponse.json(release);
  }

  return NextResponse.json({ error: "No release available" }, { status: 404 });
}
