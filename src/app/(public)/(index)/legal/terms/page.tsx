import type { Metadata } from "next";
import { LegalPage } from "@/components/page/LegalPage";
import { getLegal } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/site";

export async function generateMetadata(): Promise<Metadata> {
  const doc = await getLegal("terms");
  return pageMetadata({
    title: "Terms and Conditions",
    description: "The terms that apply to using the Qtonz website.",
    path: "/legal/terms",
    noindex: !doc || doc.isPlaceholder,
  });
}

export default async function TermsPage() {
  return <LegalPage title="Terms and Conditions" doc={await getLegal("terms")} />;
}
