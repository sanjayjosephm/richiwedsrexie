import type { Metadata } from "next";
import type { SideConfig } from "./wedding";

export function invitationMetadata(cfg: SideConfig): Metadata {
  return {
    title: cfg.title,
    description: cfg.description,
    alternates: { canonical: cfg.url },
    openGraph: {
      title: `${cfg.pairName} are getting married`,
      description: cfg.description,
      url: cfg.url,
      siteName: cfg.footerLine,
      type: "website",
    },
    twitter: { card: "summary_large_image" },
  };
}
