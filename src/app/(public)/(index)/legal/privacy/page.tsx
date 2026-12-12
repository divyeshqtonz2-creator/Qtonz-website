import type { Metadata } from "next";
import { LegalPage } from "@/components/page/LegalPage";
import { getLegal } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getLegal("privacy");
  return pageMetadata({
    title: "Privacy Policy",
    description: "How Qtonz handles personal information on this website.",
    path: "/legal/privacy",
    noindex: !doc || doc.isPlaceholder,
  });
}

export default async function PrivacyPage() {
  return <LegalPage title="Privacy Policy" doc={await getLegal("privacy")} />;
}
