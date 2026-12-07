import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { Contact } from "@/components/contact";
import { HobbiesIntro, Running, Travel } from "@/components/hobbies";
import { buildMaps } from "@/lib/world-map";

export const metadata: Metadata = {
  title: "Hobbies · Clément Chapard",
  description: "Clément Chapard outside work: the countries he has travelled to and his running personal records.",
  alternates: { canonical: "/hobbies/" },
};

export default function HobbiesPage() {
  const views = buildMaps();

  return (
    <>
      <SiteHeader />
      <main>
        <HobbiesIntro />
        <Travel views={views} />
        <Running />
        <Contact />
      </main>
    </>
  );
}
