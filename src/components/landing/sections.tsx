import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, type KeyboardEvent, type ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

import { ARABIC_CATEGORIES, FAQ_ITEMS } from "./content";
import { ctaArrowClass, ctaClass } from "./cta";
import {
  AcademicMock,
  AdminMock,
  AnalyticsMock,
  AssessmentMock,
  CurriculumMock,
  FullInterface,
  HeroDashboard,
  MaterialMock,
} from "./mockups";
import { Reveal } from "./Reveal";
import { SectionLink } from "./SectionLink";

function SectionLabel({
  index,
  children,
  tone = "light",
}: {
  index: string;
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        tone === "dark" ? "text-pink" : "text-pink-deep",
      )}
    >
      <span>{index}</span>
      <span className="h-px w-10 bg-current" />
      <span>{children}</span>
    </p>
  );
}

/* ---------- 02 Hero ---------- */

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-emerald text-ivory">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        lang="ar"
        dir="rtl"
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-0 select-none text-[14rem] font-bold leading-none text-ivory/[0.045] md:text-[24rem]"
      >
        العربية
      </div>

      <div className="shell relative pb-16 pt-14 md:pb-24 md:pt-20">
        <p className="eyebrow flex items-center gap-3 text-pink">
          <span className="h-px w-10 bg-pink" />
          Personal Learning Management System
        </p>

        <h1 className="display mt-7 max-w-[15ch] text-[clamp(2.6rem,7.2vw,6.75rem)]">
          Kelola Pembelajaran <span className="text-pink">Bahasa Arab.</span> Lebih Terstruktur,{" "}
          <span className="text-pink">Lebih Mudah.</span>
        </h1>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <p className="max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
              Platform terpadu untuk membantu guru Bahasa Arab mengelola pembelajaran, materi,
              asesmen, perkembangan siswa, dan administrasi mengajar dalam satu sistem.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <SectionLink hash="antarmuka" className={ctaClass("pink")}>
                Jelajahi Platform
                <ArrowRight className={ctaArrowClass} />
              </SectionLink>
              <SectionLink hash="fitur" className={ctaClass("outlineLight")}>
                Lihat Fitur
              </SectionLink>
            </div>
            <p className="mt-10 border-t border-ivory/20 pt-5 text-sm text-ivory/70">
              Satu platform. Seluruh ekosistem pembelajaran.
            </p>
          </div>

          <div className="lg:col-span-8">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 Value proposition ---------- */

const VALUES = [
  {
    n: "01",
    title: "Terintegrasi",
    text: "Seluruh data pembelajaran terhubung dalam satu sistem terpusat.",
  },
  {
    n: "02",
    title: "Terstruktur",
    text: "Pengelolaan kurikulum, materi, kelas, dan asesmen menjadi lebih sistematis.",
  },
  {
    n: "03",
    title: "Terdokumentasi",
    text: "Aktivitas pembelajaran dan administrasi tersimpan serta mudah ditelusuri.",
  },
] as const;

export function ValueProposition() {
  return (
    <section className="bg-ivory">
      <div className="shell py-20 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="01">Satu Sistem</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4rem)] text-emerald">
              Seluruh Aktivitas Mengajar, Terintegrasi dalam Satu Sistem.
            </h2>
          </div>
          <p className="self-end text-base leading-relaxed text-charcoal/80 md:text-lg lg:col-span-4 lg:col-start-9">
            Berhenti berpindah-pindah aplikasi dan mengelola data secara terpisah. Satukan aktivitas
            akademik dan administrasi guru dalam satu platform.
          </p>
        </div>

        <div className="mt-16 grid border-t border-charcoal md:mt-24 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal
              key={v.n}
              delay={i * 80}
              className={cn(
                "border-b border-line py-10 md:border-b-0 md:py-12 md:pr-10",
                i > 0 && "md:border-l md:border-line md:pl-10",
              )}
            >
              <div className="text-[5.5rem] font-bold leading-none tracking-[-0.05em] text-emerald md:text-[8rem]">
                {v.n}
              </div>
              <h3 className="eyebrow mt-8 text-pink-deep">{v.title}</h3>
              <p className="mt-3 max-w-xs text-lg leading-snug text-charcoal">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 Feature showcase ---------- */

function FeatureText({
  n,
  title,
  children,
  className,
}: {
  n: string;
  title: string;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={className}>
      <p className="eyebrow flex items-center gap-3 text-pink-deep">
        <span>Fitur {n}</span>
        <span className="h-px w-8 bg-current" />
      </p>
      <h3 className="mt-4 text-2xl font-bold leading-tight tracking-tight text-emerald md:text-3xl">
        {title}
      </h3>
      <p className="mt-3 max-w-md text-base leading-relaxed text-charcoal/80">{children}</p>
    </div>
  );
}

export function Features() {
  return (
    <section id="fitur" className="bg-background">
      <div className="shell py-20 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel index="02">Fitur</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4rem)] text-emerald">
              Semua yang Dibutuhkan Guru Bahasa Arab.
            </h2>
          </div>
          <p className="self-end text-base leading-relaxed text-charcoal/80 md:text-lg lg:col-span-4">
            Dirancang untuk mengintegrasikan kebutuhan pembelajaran dan administrasi guru dalam satu
            ekosistem digital.
          </p>
        </div>

        {/* Row A: text left, wide visual right */}
        <div
          id="fitur-akademik"
          className="mt-16 grid scroll-mt-24 items-end gap-8 border-t border-charcoal pt-10 md:mt-24 lg:grid-cols-12"
        >
          <FeatureText n="01" title="Academic Management" className="lg:col-span-4">
            Kelola data siswa, kelas, tahun ajaran, mata pelajaran, dan data akademik secara
            terpusat.
          </FeatureText>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <AcademicMock />
          </Reveal>
        </div>

        {/* Row B: two uneven columns */}
        <div className="mt-16 grid gap-16 border-t border-line pt-10 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <div id="fitur-kurikulum" className="scroll-mt-24 lg:col-span-5">
            <Reveal>
              <CurriculumMock />
            </Reveal>
            <FeatureText n="02" title="Curriculum & Lesson Planning" className="mt-8">
              Susun kurikulum, tujuan pembelajaran, modul ajar, dan perencanaan kegiatan mengajar
              secara sistematis.
            </FeatureText>
          </div>
          <div id="fitur-materi" className="scroll-mt-24 lg:col-span-6 lg:col-start-7 lg:mt-24">
            <FeatureText n="03" title="Arabic Learning Materials" className="mb-8">
              Organisasikan materi Bahasa Arab, kosakata, Nahwu, Sharaf, membaca, dan menulis dalam
              bank materi digital.
            </FeatureText>
            <Reveal>
              <MaterialMock />
            </Reveal>
          </div>
        </div>

        {/* Row C: wide visual left, text right */}
        <div
          id="fitur-asesmen"
          className="mt-16 grid scroll-mt-24 items-start gap-8 border-t border-line pt-10 md:mt-24 lg:grid-cols-12"
        >
          <Reveal className="order-2 lg:order-1 lg:col-span-8">
            <AssessmentMock />
          </Reveal>
          <FeatureText
            n="04"
            title="Assessment & Evaluation"
            className="order-1 lg:order-2 lg:col-span-4"
          >
            Kelola tugas, kuis, ujian, penilaian, remedial, serta pemantauan hasil belajar siswa.
          </FeatureText>
        </div>

        {/* Row D: two uneven columns, mirrored */}
        <div className="mt-16 grid gap-16 border-t border-line pt-10 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <div id="fitur-administrasi" className="scroll-mt-24 lg:col-span-6 lg:mt-20">
            <FeatureText n="05" title="Teacher Administration" className="mb-8">
              Kelola administrasi pembelajaran, dokumentasi mengajar, rekap penilaian, dan laporan
              akademik.
            </FeatureText>
            <Reveal>
              <AdminMock />
            </Reveal>
          </div>
          <div id="fitur-analitik" className="scroll-mt-24 lg:col-span-5 lg:col-start-8">
            <Reveal>
              <AnalyticsMock />
            </Reveal>
            <FeatureText n="06" title="Analytics & Reporting" className="mt-8">
              Pantau perkembangan belajar siswa dan evaluasi aktivitas pembelajaran melalui
              dashboard dan laporan.
            </FeatureText>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 05 Interface preview ---------- */

const INTERFACE_PARTS = [
  "Dasbor utama",
  "Navigasi samping",
  "Ringkasan siswa",
  "Progres belajar",
  "Aktivitas terbaru",
  "Statistik asesmen",
  "Kalender akademik",
  "Materi Bahasa Arab",
] as const;

export function InterfacePreview() {
  return (
    <section id="antarmuka" className="relative overflow-hidden bg-emerald text-ivory">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shell relative py-20 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel index="03" tone="dark">
              Antarmuka
            </SectionLabel>
            <h2 className="display mt-6 text-[clamp(2rem,5vw,4.5rem)]">
              Dirancang untuk Alur Kerja Guru yang <span className="text-pink">Nyata.</span>
            </h2>
          </div>
          <p className="self-end text-base leading-relaxed text-ivory/80 md:text-lg lg:col-span-4">
            Antarmuka yang sederhana untuk mengelola kompleksitas pekerjaan guru.
          </p>
        </div>

        <Reveal className="mt-14 md:mt-20">
          <FullInterface />
        </Reveal>

        <ol className="mt-10 grid grid-cols-2 border-t border-ivory/20 md:grid-cols-4">
          {INTERFACE_PARTS.map((part, i) => (
            <li
              key={part}
              className="flex items-baseline gap-3 border-b border-ivory/20 py-4 text-sm text-ivory/85"
            >
              <span className="eyebrow text-pink">0{i + 1}</span>
              {part}
            </li>
          ))}
        </ol>
        <p className="mt-6 text-xs text-ivory/60">
          Tampilan di atas adalah ilustrasi dengan data contoh.
        </p>
      </div>
    </section>
  );
}

/* ---------- 06 Arabic learning experience ---------- */

export function ArabicExperience() {
  const [activeId, setActiveId] = useState<string>(ARABIC_CATEGORIES[0].id);
  const active = ARABIC_CATEGORIES.find((c) => c.id === activeId) ?? ARABIC_CATEGORIES[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = ARABIC_CATEGORIES.length;
    let nextIndex: number | undefined;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }
    if (nextIndex === undefined) return;
    const next = ARABIC_CATEGORIES[nextIndex];
    if (!next) return;
    event.preventDefault();
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section id="pembelajaran" className="bg-sage">
      <div className="shell py-20 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel index="04">Pembelajaran</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4rem)] text-emerald">
              Pembelajaran Bahasa Arab yang Lebih Terarah.
            </h2>
          </div>
          <p className="self-end text-base leading-relaxed text-charcoal/80 md:text-lg lg:col-span-4 lg:col-start-9">
            Susun materi pembelajaran Bahasa Arab secara sistematis dalam satu ruang belajar
            digital.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-8">
          <div
            role="tablist"
            aria-label="Kategori pembelajaran Bahasa Arab"
            aria-orientation="vertical"
            className="border-t border-charcoal lg:col-span-6"
          >
            {ARABIC_CATEGORIES.map((c, i) => {
              const selected = c.id === active.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="panel-materi"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(c.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, i)}
                  className={cn(
                    "grid w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-4 border-b border-charcoal/25 py-4 text-left transition-colors duration-200 md:py-5",
                    selected ? "text-emerald" : "text-charcoal/70 hover:text-emerald",
                  )}
                >
                  <span className={cn("eyebrow", selected ? "text-pink-deep" : "text-graygreen")}>
                    0{i + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-lg font-semibold tracking-tight">
                      {c.latin}
                      <span className="ml-2 text-sm font-normal text-charcoal/60">
                        {c.id_label}
                      </span>
                    </span>
                    <span className="mt-0.5 block text-sm text-charcoal/70">{c.desc}</span>
                  </span>
                  <span
                    lang="ar"
                    dir="rtl"
                    className={cn(
                      "text-3xl font-semibold leading-none md:text-5xl",
                      selected && "text-emerald",
                    )}
                  >
                    {c.ar}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id="panel-materi"
            aria-labelledby={`tab-${active.id}`}
            className="lg:col-span-5 lg:col-start-8"
          >
            <div className="border border-charcoal/20 bg-background lg:sticky lg:top-24">
              <div className="flex items-center justify-between border-b border-line px-5 py-3">
                <span className="flex items-center gap-2.5 text-xs font-semibold">
                  <span className="size-1.5 bg-pink" />
                  Materi — {active.latin}
                </span>
                <span className="text-[11px] text-graygreen">Contoh materi</span>
              </div>
              <div key={active.id} className="animate-in fade-in duration-300">
                <div className="border-b border-line px-5 py-7 md:px-7">
                  <p className="eyebrow text-pink-deep">{active.titleId}</p>
                  <p
                    lang="ar"
                    dir="rtl"
                    className="mt-3 text-4xl font-semibold leading-relaxed text-emerald md:text-5xl md:leading-relaxed"
                  >
                    {active.title}
                  </p>
                </div>
                <ul>
                  {active.lines.map((line, i) => (
                    <li
                      key={line.ar}
                      className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-3 border-b border-line px-5 py-4 last:border-b-0 md:px-7"
                    >
                      <span className="pt-2 text-[11px] font-semibold tabular-nums text-graygreen">
                        {i + 1}
                      </span>
                      <div>
                        <p lang="ar" dir="rtl" className="text-2xl text-charcoal">
                          {line.ar}
                        </p>
                        <p className="mt-1 text-sm text-charcoal/70">{line.id}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 How it works ---------- */

const STEPS = [
  {
    n: "01",
    title: "Siapkan Data Akademik",
    text: "Masukkan data siswa, kelas, dan tahun ajaran.",
  },
  {
    n: "02",
    title: "Susun Pembelajaran",
    text: "Atur kurikulum, materi, dan rencana pembelajaran.",
  },
  {
    n: "03",
    title: "Jalankan Asesmen",
    text: "Kelola tugas, ujian, penilaian, dan evaluasi siswa.",
  },
  {
    n: "04",
    title: "Pantau & Dokumentasikan",
    text: "Lihat perkembangan belajar dan hasilkan dokumentasi pembelajaran.",
  },
] as const;

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="bg-background">
      <div className="shell py-20 md:py-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionLabel index="05">Cara Kerja</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2rem,4.6vw,4rem)] text-emerald">
              Mulai Kelola Pembelajaran dalam Langkah Sederhana.
            </h2>
          </div>
        </div>

        <ol className="mt-14 grid md:mt-24 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li
              key={s.n}
              className="relative border-l border-charcoal pb-12 pl-8 last:pb-0 lg:border-l-0 lg:border-t lg:pb-0 lg:pl-0 lg:pr-8 lg:pt-10"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[5px] top-0 size-[9px] lg:-top-[5px] lg:left-0",
                  i === 0 ? "bg-pink" : "bg-emerald",
                )}
              />
              <Reveal delay={i * 80}>
                <div className="text-[4.5rem] font-bold leading-none tracking-[-0.05em] text-emerald lg:text-[6.5rem]">
                  {s.n}
                </div>
                <h3 className="eyebrow mt-6 text-pink-deep">{s.title}</h3>
                <p className="mt-3 max-w-[16rem] text-base leading-relaxed text-charcoal/80">
                  {s.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 08 Benefits ---------- */

const TEACHER_BENEFITS = [
  "Mengurangi pekerjaan administratif yang berulang.",
  "Mempermudah pengelolaan materi pembelajaran.",
  "Memudahkan pencatatan hasil belajar.",
  "Membantu dokumentasi aktivitas mengajar.",
  "Memberikan gambaran perkembangan siswa.",
] as const;

const STUDENT_BENEFITS = [
  "Materi lebih terorganisasi.",
  "Aktivitas belajar lebih terarah.",
  "Perkembangan belajar lebih mudah dipantau.",
  "Evaluasi pembelajaran lebih terstruktur.",
] as const;

function BenefitList({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div>
      <h3 className="eyebrow border-b border-pink pb-4 text-pink">{title}</h3>
      <ul>
        {items.map((item, i) => (
          <li
            key={item}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline border-b border-ivory/20 py-5"
          >
            <span className="text-xs tabular-nums text-ivory/55">0{i + 1}</span>
            <span className="text-lg leading-snug md:text-xl">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Benefits() {
  return (
    <section id="tentang" className="bg-emerald text-ivory">
      <div className="shell py-20 md:py-32">
        <SectionLabel index="06" tone="dark">
          Manfaat
        </SectionLabel>
        <h2 className="display mt-8 text-[clamp(2.5rem,8vw,7.5rem)]">
          Lebih <span className="text-pink">Fokus Mengajar.</span>
          <br />
          Lebih <span className="text-pink">Tertata Mengelola.</span>
        </h2>

        <div className="mt-16 grid gap-14 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <BenefitList title="Untuk Guru" items={TEACHER_BENEFITS} />
          </Reveal>
          <Reveal className="lg:col-span-5 lg:col-start-8" delay={80}>
            <BenefitList title="Untuk Siswa" items={STUDENT_BENEFITS} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- 09 FAQ ---------- */

export function Faq() {
  return (
    <section id="faq" className="bg-ivory">
      <div className="shell grid gap-12 py-20 md:py-32 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionLabel index="07">FAQ</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2rem,4vw,3.5rem)] text-emerald">
              Pertanyaan yang Sering Diajukan.
            </h2>
          </div>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <Accordion type="single" collapsible className="border-t border-charcoal">
            {FAQ_ITEMS.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`} className="border-charcoal/25">
                <AccordionTrigger className="gap-6 py-6 text-lg font-semibold tracking-tight text-emerald hover:text-forest hover:no-underline md:text-xl [&>svg]:size-5 [&>svg]:text-pink-deep">
                  <span className="flex items-baseline gap-5">
                    <span className="eyebrow w-5 shrink-0 text-pink-deep">0{i + 1}</span>
                    {item.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-7 pl-10 pr-8 text-base leading-relaxed text-charcoal/80">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

/* ---------- 10 Final call to action ---------- */

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-emerald text-ivory">
      <div className="grid-lines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="shell relative py-24 md:py-40">
        <h2 className="display max-w-[14ch] text-[clamp(2.6rem,8vw,7.5rem)] text-pink">
          Bangun Pengelolaan Pembelajaran yang Lebih Terintegrasi.
        </h2>
        <div className="mt-14 grid gap-10 border-t border-ivory/20 pt-10 lg:grid-cols-12 lg:gap-8">
          <p className="max-w-md text-base leading-relaxed text-ivory/80 md:text-lg lg:col-span-5">
            Mulai perjalanan menuju pengelolaan pembelajaran Bahasa Arab yang lebih sistematis,
            efisien, dan terdokumentasi.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:col-start-7 lg:justify-end">
            <Link to="/mulai" className={ctaClass("pink", "h-14 px-8 text-base")}>
              Mulai Sekarang
              <ArrowRight className={ctaArrowClass} />
            </Link>
            <SectionLink hash="fitur" className={ctaClass("outlineLight", "h-14 px-8 text-base")}>
              Pelajari Fitur
            </SectionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
