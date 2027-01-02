import { cacheLife } from "next/cache";

export const SITE = {
  name: "Klippy",
  version: "v0.1.0",
  tagline: "Catat mutasi bank tanpa server, tanpa ribet.",
  apkUrl: "https://github.com/verlinof/klippy/releases/latest",
  githubUrl: "https://github.com/verlinof/klippy",
} as const;

export interface LatestRelease {
  version: string;
  apkUrl: string;
  apkName: string;
  releaseUrl: string;
}

const FALLBACK_RELEASE: LatestRelease = {
  version: SITE.version,
  apkUrl: SITE.apkUrl,
  apkName: `klippy-${SITE.version}-arm64.apk`,
  releaseUrl: SITE.apkUrl,
};

interface GitHubAsset {
  name?: unknown;
  browser_download_url?: unknown;
}

interface GitHubReleaseResponse {
  tag_name?: unknown;
  name?: unknown;
  html_url?: unknown;
  assets?: unknown;
}

export async function getLatestRelease(): Promise<LatestRelease> {
  "use cache";

  try {
    const res = await fetch(
      "https://api.github.com/repos/verlinof/klippy/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "klippy-webpage",
        },
        signal: AbortSignal.timeout(5000),
      }
    );

    if (!res.ok) {
      cacheLife("minutes");
      return FALLBACK_RELEASE;
    }

    const data = (await res.json()) as GitHubReleaseResponse;
    const version =
      typeof data.tag_name === "string" && data.tag_name.trim()
        ? data.tag_name.trim()
        : typeof data.name === "string" && data.name.trim()
          ? data.name.trim()
          : FALLBACK_RELEASE.version;

    const releaseUrl =
      typeof data.html_url === "string" && data.html_url.trim()
        ? data.html_url.trim()
        : FALLBACK_RELEASE.releaseUrl;

    const apkAsset = Array.isArray(data.assets)
      ? (data.assets as GitHubAsset[]).find(
          (asset) =>
            typeof asset?.name === "string" &&
            asset.name.endsWith(".apk") &&
            typeof asset?.browser_download_url === "string"
        )
      : undefined;

    cacheLife("hours");
    return {
      version,
      apkUrl:
        typeof apkAsset?.browser_download_url === "string"
          ? apkAsset.browser_download_url
          : releaseUrl,
      apkName:
        typeof apkAsset?.name === "string"
          ? apkAsset.name
          : `klippy-${version}-arm64.apk`,
      releaseUrl,
    };
  } catch {
    cacheLife("minutes");
    return FALLBACK_RELEASE;
  }
}
