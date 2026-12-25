import type { Metadata } from "next";
import { analyticsSummary } from "@/lib/summaries";

export const metadata: Metadata = { title: "GitHub Stats", description: analyticsSummary() };

export default function AnalyticsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
