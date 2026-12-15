import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { Contact } from "@/components/sections/home/Contact";
import { CultureSection } from "@/components/sections/home/CultureSection";
import { GlobalPresence } from "@/components/sections/home/GlobalPresence";
import { Hero } from "@/components/sections/home/Hero";
import { Infrastructure } from "@/components/sections/home/Infrastructure";
import { Insights } from "@/components/sections/home/Insights";
import { Intro } from "@/components/sections/home/Intro";
import { JourneySection } from "@/components/sections/home/JourneySection";
import { Leadership } from "@/components/sections/home/Leadership";
import { PartnersSection } from "@/components/sections/home/PartnersSection";
import { Products } from "@/components/sections/home/Products";
import { getHomeContent } from "@/lib/content/home";

export const metadata: Metadata = {
  description:
    "We build what moves tomorrow. Building products, creating possibilities and shaping digital experiences.",
};

/** The Living Ecosystem homepage. Content comes from the home content layer (see lib/content/home). */
export default async function HomePage() {
  const content = await getHomeContent();
  return (
    <PageTransition>
      <Hero icons={content.productIcons} />
      <Intro statement={content.introStatement} />
      <Products sections={content.productSections} intro={content.productsIntro} />
      <PartnersSection partners={content.partners} />
      <Infrastructure previews={content.infrastructure} />
      <CultureSection culture={content.culture} />
      <Leadership leaders={content.leaders} />
      <Insights articles={content.articles} />
      <JourneySection milestones={content.milestones} />
      <GlobalPresence locations={content.locations} />
      <Contact />
    </PageTransition>
  );
}
