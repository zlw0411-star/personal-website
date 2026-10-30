import type { Metadata } from "next";

export const PUBLIC_SITE_URL = "https://aboutme.lingwei.workers.dev";
export const SITE_TITLE = "个人作品集";

export function publicPageMetadata(path: string, title: string, description: string): Metadata {
  const url = new URL(path, PUBLIC_SITE_URL).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "zh_CN",
      siteName: SITE_TITLE,
      url,
      title,
      description,
    },
    twitter: { card: "summary", title, description },
  };
}
