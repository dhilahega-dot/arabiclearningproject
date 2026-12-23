import { createFileRoute } from "@tanstack/react-router";

import { InterestForm } from "@/components/landing/InterestForm";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { SiteHeader } from "@/components/landing/SiteHeader";

const TITLE = "Mulai Sekarang | Arabic Learning App";
const DESCRIPTION =
  "Tinggalkan nama dan email Anda untuk menyampaikan minat menggunakan Arabic Learning App, Personal LMS untuk guru Bahasa Arab.";

export const Route = createFileRoute("/mulai")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MulaiPage,
});

function MulaiPage() {
  return (
    <>
      <SiteHeader />
      <main id="konten" className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-12">
        <section className="relative overflow-hidden bg-emerald text-ivory lg:col-span-6">
          <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex h-full flex-col justify-between gap-16 px-5 py-14 md:px-10 md:py-20">
            <div>
              <p className="eyebrow flex items-center gap-3 text-pink">
                <span className="h-px w-10 bg-pink" />
                Mulai Sekarang
              </p>
              <h1 className="display mt-7 text-[clamp(2.4rem,5.5vw,5rem)]">
                Sampaikan <span className="text-pink">minat Anda.</span>
              </h1>
              <p className="mt-8 max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
                Akses masuk ke platform belum tersedia dari halaman ini. Tinggalkan nama dan email
                Anda, dan kami akan menghubungi Anda mengenai Arabic Learning App.
              </p>
            </div>
            <p
              lang="ar"
              dir="rtl"
              className="text-5xl font-semibold leading-relaxed text-ivory/90 md:text-6xl md:leading-relaxed"
            >
              أَهْلًا وَسَهْلًا
              <span
                lang="id"
                dir="ltr"
                className="mt-2 block font-sans text-sm font-normal text-ivory/60"
              >
                Selamat datang
              </span>
            </p>
          </div>
        </section>

        <section className="bg-ivory lg:col-span-6">
          <div className="mx-auto max-w-xl px-5 py-14 md:px-10 md:py-20">
            <InterestForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
