import type { Metadata } from "next";
import SiteFrame from "@/components/board/SiteFrame";
import { getProfile } from "@/lib/content";

// Link previews. Next fills in each page's own title, description and `opengraph-image`.
export const metadata: Metadata = {
  openGraph: { type: "website", siteName: getProfile().name, locale: "en_US", url: "./" },
  twitter: { card: "summary_large_image" },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteFrame>{children}</SiteFrame>;
}
