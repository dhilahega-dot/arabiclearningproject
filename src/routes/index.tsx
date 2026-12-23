import { createFileRoute } from "@tanstack/react-router";

import {
  ArabicExperience,
  Benefits,
  Faq,
  Features,
  FinalCta,
  Hero,
  HowItWorks,
  InterfacePreview,
  ValueProposition,
} from "@/components/landing/sections";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

const TITLE = "Arabic Learning App | Personal LMS untuk Guru Bahasa Arab";
const DESCRIPTION =
  "Arabic Learning App adalah platform Personal LMS untuk membantu guru Bahasa Arab mengelola pembelajaran, materi, asesmen, perkembangan siswa, dan administrasi mengajar dalam satu sistem.";

// No og:image here: hosting supplies the project's preview image.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      {
        name: "keywords",
        content:
          "Personal LMS Bahasa Arab, aplikasi pembelajaran Bahasa Arab, LMS Bahasa Arab, sistem administrasi guru, platform pembelajaran Bahasa Arab, manajemen pembelajaran guru, aplikasi guru Bahasa Arab",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "id_ID" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#konten"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-pink focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-emerald-deep"
      >
        Lewati ke konten
      </a>
      <SiteHeader trackSections />
      <main id="konten">
        <Hero />
        <ValueProposition />
        <Features />
        <InterfacePreview />
        <ArabicExperience />
        <HowItWorks />
        <Benefits />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
