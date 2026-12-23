import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { LogoMark } from "./Logo";

/*
 * Representative interface mockups, drawn in markup so they stay sharp at any size.
 * All names and numbers are sample data. Each mockup is exposed to assistive tech as one
 * described image.
 */

const SIDEBAR_ITEMS = [
  "Dasbor",
  "Data Akademik",
  "Kurikulum",
  "Materi",
  "Asesmen",
  "Administrasi",
  "Laporan",
] as const;

function Mock({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("border border-line bg-background text-charcoal", className)}
    >
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

function TopBar({ title, meta }: { title: string; meta?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="size-1.5 shrink-0 bg-pink" />
        <span className="truncate text-[11px] font-semibold tracking-tight">{title}</span>
      </div>
      <span className="shrink-0 text-[10px] text-graygreen">{meta ?? "Data contoh"}</span>
    </div>
  );
}

function Sidebar({ active, className }: { active: string; className?: string | undefined }) {
  return (
    <div className={cn("w-32 shrink-0 bg-emerald py-4 text-ivory", className)}>
      <div className="flex items-center gap-2 px-4 pb-4">
        <LogoMark className="size-4" />
        <span className="text-[10px] font-semibold tracking-tight">ALA</span>
      </div>
      <ul>
        {SIDEBAR_ITEMS.map((item) => (
          <li
            key={item}
            className={cn(
              "border-l-2 px-4 py-1.5 text-[10px]",
              item === active
                ? "border-pink bg-forest font-semibold text-ivory"
                : "border-transparent text-ivory/65",
            )}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="px-4 py-3">
      <div className="text-[9px] font-semibold uppercase tracking-[0.14em] text-graygreen">
        {label}
      </div>
      <div className="mt-1 text-xl font-bold leading-none tracking-tight text-emerald">{value}</div>
      {note ? <div className="mt-1 text-[9px] text-graygreen">{note}</div> : null}
    </div>
  );
}

function PanelTitle({ children }: { children: ReactNode }) {
  return (
    <div className="mb-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-graygreen">
      {children}
    </div>
  );
}

function Bar({ value, tone = "emerald" }: { value: number; tone?: "emerald" | "pink" }) {
  return (
    <div className="h-1.5 w-full bg-sage">
      <div
        className={cn("h-full", tone === "pink" ? "bg-pink" : "bg-emerald")}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

const SKILLS = [
  { ar: "المفردات", value: 86 },
  { ar: "النحو", value: 72 },
  { ar: "الصرف", value: 64 },
  { ar: "القراءة", value: 81 },
  { ar: "الكتابة", value: 69 },
] as const;

function SkillProgress() {
  return (
    <div className="space-y-2">
      {SKILLS.map((s, i) => (
        <div
          key={s.ar}
          className="grid grid-cols-[3.5rem_minmax(0,1fr)_1.75rem] items-center gap-2"
        >
          <span lang="ar" dir="rtl" className="text-[11px] leading-none">
            {s.ar}
          </span>
          <Bar value={s.value} tone={i === 0 ? "pink" : "emerald"} />
          <span className="text-right text-[10px] tabular-nums text-graygreen">{s.value}%</span>
        </div>
      ))}
    </div>
  );
}

const UPCOMING = [
  { day: "Sen", date: "12", title: "Kuis Mufradat — Kelas VII A", tag: "Kuis" },
  { day: "Rab", date: "14", title: "Tugas Kitabah — Kelas VIII A", tag: "Tugas" },
  { day: "Jum", date: "16", title: "Ulangan Nahwu — Kelas VII B", tag: "Ujian" },
] as const;

function UpcomingList() {
  return (
    <ul>
      {UPCOMING.map((u, i) => (
        <li
          key={u.title}
          className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-2.5 border-t border-line py-2 first:border-t-0 first:pt-0"
        >
          <div className="text-center leading-none">
            <div className="text-[8px] uppercase tracking-wider text-graygreen">{u.day}</div>
            <div className="mt-0.5 text-sm font-bold text-emerald">{u.date}</div>
          </div>
          <span className="truncate text-[10px]">{u.title}</span>
          <span
            className={cn(
              "px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider",
              i === 0 ? "bg-blush text-emerald-deep" : "bg-sage text-emerald-deep",
            )}
          >
            {u.tag}
          </span>
        </li>
      ))}
    </ul>
  );
}

function ScoreBars({
  values,
  className,
}: {
  values: readonly number[];
  className?: string | undefined;
}) {
  return (
    <div className={cn("flex h-16 items-end gap-1.5", className)}>
      {values.map((v, i) => (
        <div
          key={i}
          className={cn("flex-1", i === values.length - 2 ? "bg-pink" : "bg-emerald")}
          style={{ height: `${v}%` }}
        />
      ))}
    </div>
  );
}

function LineChart({ className }: { className?: string | undefined }) {
  return (
    <svg viewBox="0 0 240 80" className={cn("w-full", className)} preserveAspectRatio="none">
      {[20, 40, 60].map((y) => (
        <line key={y} x1="0" x2="240" y1={y} y2={y} className="stroke-line" strokeWidth="1" />
      ))}
      <polyline
        points="0,62 40,54 80,56 120,40 160,34 200,24 240,16"
        fill="none"
        className="stroke-emerald"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
      <polyline
        points="0,70 40,66 80,60 120,58 160,48 200,44 240,36"
        fill="none"
        className="stroke-pink"
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

const STUDENTS = [
  { name: "Ahmad Fauzi", kelas: "VII A", hadir: "96%", nilai: 88, status: "Tuntas" },
  { name: "Siti Aisyah", kelas: "VII A", hadir: "100%", nilai: 92, status: "Tuntas" },
  { name: "Muhammad Rizki", kelas: "VII B", hadir: "89%", nilai: 68, status: "Remedial" },
  { name: "Nur Halimah", kelas: "VIII A", hadir: "94%", nilai: 81, status: "Tuntas" },
  { name: "Yusuf Hakim", kelas: "VIII A", hadir: "91%", nilai: 74, status: "Tuntas" },
] as const;

function StudentTable({ rows = 5, compact = false }: { rows?: number; compact?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[260px] text-left text-[10px]">
        <thead>
          <tr className="border-b border-charcoal text-[8px] uppercase tracking-[0.14em] text-graygreen">
            <th className="py-1.5 font-semibold">Nama</th>
            <th className="py-1.5 font-semibold">Kelas</th>
            {compact ? null : <th className="py-1.5 font-semibold">Hadir</th>}
            <th className="py-1.5 text-right font-semibold">Nilai</th>
            <th className="py-1.5 pl-3 font-semibold">Status</th>
          </tr>
        </thead>
        <tbody>
          {STUDENTS.slice(0, rows).map((s) => (
            <tr key={s.name} className="border-b border-line last:border-b-0">
              <td className="py-1.5 pr-2 font-medium whitespace-nowrap">{s.name}</td>
              <td className="py-1.5 pr-2 text-graygreen whitespace-nowrap">{s.kelas}</td>
              {compact ? null : (
                <td className="py-1.5 pr-2 tabular-nums text-graygreen whitespace-nowrap">
                  {s.hadir}
                </td>
              )}
              <td className="py-1.5 text-right font-semibold tabular-nums">{s.nilai}</td>
              <td className="py-1.5 pl-3 whitespace-nowrap">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className={cn("size-1.5", s.status === "Remedial" ? "bg-pink" : "bg-emerald")}
                  />
                  {s.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Hero dashboard ---------- */

export function HeroDashboard({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Pratinjau ilustratif dasbor Arabic Learning App: statistik siswa, progres belajar per keterampilan, kegiatan mendatang, dan ringkasan asesmen."
    >
      <div className="flex">
        <Sidebar active="Dasbor" className="hidden sm:block" />
        <div className="min-w-0 flex-1">
          <TopBar title="Dasbor" meta="Tahun Ajaran 2026/2027 · Ganjil" />
          <div className="grid grid-cols-2 border-b border-line md:grid-cols-4">
            <div>
              <Stat label="Siswa" value="96" note="4 kelas" />
            </div>
            <div className="border-l border-line">
              <Stat label="Materi" value="48" note="6 kategori" />
            </div>
            <div className="border-t border-line md:border-l md:border-t-0">
              <Stat label="Tugas aktif" value="7" note="3 perlu dinilai" />
            </div>
            <div className="border-l border-t border-line md:border-t-0">
              <Stat label="Rata-rata" value="82" note="Seluruh kelas" />
            </div>
          </div>
          <div className="grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:divide-x md:divide-line">
            <div className="p-4">
              <PanelTitle>Progres belajar</PanelTitle>
              <SkillProgress />
            </div>
            <div className="border-t border-line p-4 md:border-t-0">
              <PanelTitle>Kegiatan mendatang</PanelTitle>
              <UpcomingList />
            </div>
          </div>
          <div className="hidden grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] divide-x divide-line border-t border-line md:grid">
            <div className="p-4">
              <PanelTitle>Ringkasan asesmen</PanelTitle>
              <ScoreBars values={[38, 52, 74, 100, 82, 46]} />
              <div className="mt-1.5 flex justify-between text-[8px] text-graygreen">
                <span>&lt;60</span>
                <span>100</span>
              </div>
            </div>
            <div className="p-4">
              <PanelTitle>Aktivitas pembelajaran</PanelTitle>
              <StudentTable rows={3} compact />
            </div>
          </div>
        </div>
      </div>
    </Mock>
  );
}

/* ---------- Full interface preview ---------- */

const CAL_DAYS = Array.from({ length: 28 }, (_, i) => i + 1);
const CAL_MARKS: Record<number, "pink" | "emerald"> = {
  12: "pink",
  14: "emerald",
  16: "emerald",
  23: "pink",
};

const RECENT: readonly { text: string; ar?: string }[] = [
  { text: "Nilai kuis Mufradat Kelas VII A disimpan" },
  { text: "Materi baru: ", ar: "الْمُبْتَدَأُ وَالْخَبَرُ" },
  { text: "Kehadiran Kelas VIII A dicatat" },
  { text: "Modul ajar Pekan 6 diperbarui" },
];

const MATERIALS = [
  { ar: "أَدَوَاتُ الْمَدْرَسَةِ", cat: "Mufradat", kelas: "VII" },
  { ar: "الْمُبْتَدَأُ وَالْخَبَرُ", cat: "Nahwu", kelas: "VII" },
  { ar: "تَصْرِيفُ الْفِعْلِ", cat: "Sharaf", kelas: "VIII" },
] as const;

export function FullInterface({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Pratinjau ilustratif antarmuka Arabic Learning App: navigasi samping, ringkasan siswa, progres belajar, aktivitas terbaru, statistik asesmen, kalender akademik, dan materi Bahasa Arab."
    >
      <div className="flex">
        <Sidebar active="Dasbor" className="hidden w-40 md:block" />
        <div className="min-w-0 flex-1">
          <TopBar title="Dasbor — Ustadzah Fatimah" meta="Tahun Ajaran 2026/2027 · Ganjil" />
          <div className="grid grid-cols-2 border-b border-line lg:grid-cols-4">
            <div>
              <Stat label="Siswa" value="96" note="4 kelas" />
            </div>
            <div className="border-l border-line">
              <Stat label="Kehadiran" value="94%" note="Bulan ini" />
            </div>
            <div className="border-t border-line lg:border-l lg:border-t-0">
              <Stat label="Tugas selesai" value="81%" note="7 tugas aktif" />
            </div>
            <div className="border-l border-t border-line lg:border-t-0">
              <Stat label="Rata-rata nilai" value="82" note="Seluruh kelas" />
            </div>
          </div>

          <div className="grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:divide-x lg:divide-line">
            <div className="p-4 sm:p-5">
              <PanelTitle>Ringkasan siswa</PanelTitle>
              <StudentTable />
            </div>
            <div className="border-t border-line p-4 sm:p-5 lg:border-t-0">
              <PanelTitle>Progres belajar</PanelTitle>
              <LineChart className="h-24" />
              <div className="mt-2 flex gap-4 text-[9px] text-graygreen">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-3 bg-emerald" /> Kelas VII
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-0.5 w-3 bg-pink" /> Kelas VIII
                </span>
              </div>
            </div>
          </div>

          <div className="hidden border-t border-line sm:grid sm:grid-cols-2 lg:grid-cols-4">
            <div className="p-4 sm:p-5">
              <PanelTitle>Aktivitas terbaru</PanelTitle>
              <ul className="space-y-2">
                {RECENT.map((r, i) => (
                  <li key={r.text} className="flex gap-2 text-[10px] leading-snug">
                    <span
                      className={cn("mt-1 size-1.5 shrink-0", i === 0 ? "bg-pink" : "bg-sage")}
                    />
                    <span>
                      {r.text}
                      {r.ar ? (
                        <span lang="ar" dir="rtl">
                          {r.ar}
                        </span>
                      ) : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="border-l border-line p-4 sm:p-5">
              <PanelTitle>Statistik asesmen</PanelTitle>
              <ScoreBars values={[30, 48, 70, 100, 84, 52]} className="h-20" />
              <div className="mt-2 text-[9px] text-graygreen">Sebaran nilai · 12 asesmen</div>
            </div>
            <div className="border-t border-line p-4 sm:p-5 lg:border-l lg:border-t-0">
              <PanelTitle>Kalender akademik</PanelTitle>
              <div className="grid grid-cols-7 gap-px text-center text-[9px] tabular-nums">
                {CAL_DAYS.map((d) => {
                  const mark = CAL_MARKS[d];
                  return (
                    <span
                      key={d}
                      className={cn(
                        "py-1",
                        mark === "pink" && "bg-pink font-semibold text-emerald-deep",
                        mark === "emerald" && "bg-emerald font-semibold text-ivory",
                        !mark && "text-graygreen",
                      )}
                    >
                      {d}
                    </span>
                  );
                })}
              </div>
            </div>
            <div className="border-l border-t border-line p-4 sm:p-5 lg:border-t-0">
              <PanelTitle>Materi Bahasa Arab</PanelTitle>
              <ul>
                {MATERIALS.map((m) => (
                  <li
                    key={m.ar}
                    className="border-t border-line py-1.5 first:border-t-0 first:pt-0"
                  >
                    <div lang="ar" dir="rtl" className="text-[13px] leading-snug">
                      {m.ar}
                    </div>
                    <div className="text-[9px] text-graygreen">
                      {m.cat} · Kelas {m.kelas}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Mock>
  );
}

/* ---------- Feature mockups ---------- */

function Tabs({ items, active = 0 }: { items: readonly string[]; active?: number }) {
  return (
    <div className="flex gap-5 overflow-x-auto border-b border-line px-4">
      {items.map((t, i) => (
        <span
          key={t}
          className={cn(
            "-mb-px shrink-0 whitespace-nowrap border-b-2 py-2 text-[10px]",
            i === active
              ? "border-pink font-semibold text-emerald"
              : "border-transparent text-graygreen",
          )}
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function AcademicMock({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Ilustrasi halaman data akademik: daftar siswa per kelas dengan kehadiran, nilai, dan status."
    >
      <TopBar title="Data Akademik — Siswa" />
      <Tabs items={["Siswa", "Kelas", "Tahun Ajaran", "Mata Pelajaran"]} />
      <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
        <Stat label="Siswa" value="96" />
        <Stat label="Kelas" value="4" />
        <Stat label="Tahun ajaran" value="26/27" />
      </div>
      <div className="p-4">
        <StudentTable />
      </div>
    </Mock>
  );
}

const WEEKS = [
  { w: "01", ar: "التَّعَارُفُ", goal: "Memperkenalkan diri secara lisan", state: "Selesai" },
  { w: "02", ar: "أَدَوَاتُ الْمَدْرَسَةِ", goal: "Menyebutkan benda di kelas", state: "Selesai" },
  { w: "03", ar: "الْأُسْرَةُ", goal: "Menyusun kalimat tentang keluarga", state: "Berjalan" },
  { w: "04", ar: "الْبَيْتُ", goal: "Membaca teks deskriptif pendek", state: "Rencana" },
] as const;

export function CurriculumMock({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Ilustrasi perencanaan kurikulum: daftar pekan dengan tema berbahasa Arab, tujuan pembelajaran, dan status."
    >
      <TopBar title="Kurikulum — Kelas VII · Semester Ganjil" />
      <ul className="px-4">
        {WEEKS.map((wk) => (
          <li
            key={wk.w}
            className="grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-line py-3 last:border-b-0"
          >
            <span className="text-base font-bold leading-none text-emerald">{wk.w}</span>
            <div className="min-w-0">
              <div lang="ar" dir="rtl" className="text-left text-sm leading-snug">
                {wk.ar}
              </div>
              <div className="truncate text-[10px] text-graygreen">{wk.goal}</div>
            </div>
            <span
              className={cn(
                "px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wider",
                wk.state === "Berjalan" ? "bg-pink text-emerald-deep" : "bg-sage text-emerald-deep",
              )}
            >
              {wk.state}
            </span>
          </li>
        ))}
      </ul>
    </Mock>
  );
}

const VOCAB = [
  { ar: "كِتَابٌ", id: "buku" },
  { ar: "قَلَمٌ", id: "pena" },
  { ar: "مَدْرَسَةٌ", id: "sekolah" },
  { ar: "مُعَلِّمٌ", id: "guru" },
  { ar: "طَالِبٌ", id: "siswa" },
  { ar: "فَصْلٌ", id: "kelas" },
] as const;

export function MaterialMock({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Ilustrasi bank materi Bahasa Arab: kosakata berharakat beserta artinya, dikelompokkan per kategori."
    >
      <TopBar title="Bank Materi — Mufradat" />
      <Tabs items={["Mufradat", "Nahwu", "Sharaf", "Qira'ah", "Kitabah"]} />
      <div className="grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
        {VOCAB.map((v, i) => (
          <div
            key={v.ar}
            className={cn("px-4 py-4", i === 0 ? "bg-blush" : "bg-background")}
          >
            <div lang="ar" dir="rtl" className="text-2xl leading-normal text-emerald">
              {v.ar}
            </div>
            <div className="mt-1 text-[10px] text-graygreen">{v.id}</div>
          </div>
        ))}
      </div>
    </Mock>
  );
}

const ASSESSMENTS = [
  { type: "Kuis", title: "Mufradat Bab 2", kelas: "VII A", done: 100 },
  { type: "Tugas", title: "Kitabah — menyusun kalimat", kelas: "VIII A", done: 72 },
  { type: "Ujian", title: "Ulangan Nahwu", kelas: "VII B", done: 0 },
  { type: "Remedial", title: "Mufradat Bab 1", kelas: "VII B", done: 40 },
] as const;

export function AssessmentMock({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Ilustrasi halaman asesmen: daftar kuis, tugas, ujian, dan remedial dengan progres penilaian serta sebaran nilai."
    >
      <TopBar title="Asesmen & Evaluasi" />
      <div className="grid md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] md:divide-x md:divide-line">
        <ul className="px-4">
          {ASSESSMENTS.map((a) => (
            <li
              key={a.title}
              className="grid grid-cols-[3.75rem_minmax(0,1fr)_3rem] items-center gap-3 border-b border-line py-2.5 last:border-b-0"
            >
              <span
                className={cn(
                  "px-1.5 py-0.5 text-center text-[8px] font-semibold uppercase tracking-wider",
                  a.type === "Remedial" ? "bg-pink text-emerald-deep" : "bg-sage text-emerald-deep",
                )}
              >
                {a.type}
              </span>
              <div className="min-w-0">
                <div className="truncate text-[11px] font-medium">{a.title}</div>
                <div className="text-[9px] text-graygreen">Kelas {a.kelas}</div>
              </div>
              <div>
                <Bar value={a.done} tone={a.type === "Remedial" ? "pink" : "emerald"} />
                <div className="mt-1 text-right text-[8px] tabular-nums text-graygreen">
                  {a.done}%
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="border-t border-line p-4 md:border-t-0">
          <PanelTitle>Sebaran nilai</PanelTitle>
          <ScoreBars values={[24, 40, 66, 100, 78, 44]} className="h-24" />
          <div className="mt-3 grid grid-cols-2 gap-3 border-t border-line pt-3">
            <div>
              <div className="text-lg font-bold leading-none text-emerald">82</div>
              <div className="mt-1 text-[9px] text-graygreen">Rata-rata</div>
            </div>
            <div>
              <div className="text-lg font-bold leading-none text-emerald">5</div>
              <div className="mt-1 text-[9px] text-graygreen">Perlu remedial</div>
            </div>
          </div>
        </div>
      </div>
    </Mock>
  );
}

const DOCS = [
  { name: "Jurnal Mengajar", meta: "Pekan 1–6" },
  { name: "Rekap Kehadiran", meta: "Kelas VII A" },
  { name: "Rekap Penilaian", meta: "Semester Ganjil" },
  { name: "Laporan Akademik", meta: "Kelas VIII A" },
] as const;

const ATTENDANCE = [
  1, 1, 1, 0, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 2, 1,
] as const;

export function AdminMock({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Ilustrasi administrasi guru: daftar dokumen yang disusun dari data tersimpan dan rekap kehadiran."
    >
      <TopBar title="Administrasi Guru — Dokumen" />
      <ul className="px-4">
        {DOCS.map((d, i) => (
          <li
            key={d.name}
            className="grid grid-cols-[1.25rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-line py-2.5"
          >
            <span className="text-[10px] font-semibold tabular-nums text-graygreen">0{i + 1}</span>
            <div className="min-w-0">
              <div className="truncate text-[11px] font-medium">{d.name}</div>
              <div className="text-[9px] text-graygreen">{d.meta}</div>
            </div>
            <span className="text-[9px] font-semibold text-emerald">Dari data tersimpan</span>
          </li>
        ))}
      </ul>
      <div className="p-4">
        <PanelTitle>Kehadiran — Kelas VII A</PanelTitle>
        <div className="grid grid-cols-12 gap-1">
          {ATTENDANCE.map((a, i) => (
            <span
              key={i}
              className={cn(
                "aspect-square",
                a === 1 && "bg-emerald",
                a === 0 && "bg-pink",
                a === 2 && "bg-sage",
              )}
            />
          ))}
        </div>
        <div className="mt-2 flex gap-4 text-[9px] text-graygreen">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 bg-emerald" /> Hadir
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 bg-sage" /> Izin
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 bg-pink" /> Tidak hadir
          </span>
        </div>
      </div>
    </Mock>
  );
}

export function AnalyticsMock({ className }: { className?: string | undefined }) {
  return (
    <Mock
      className={className}
      label="Ilustrasi dasbor analitik: grafik perkembangan belajar dan penyelesaian tugas per keterampilan."
    >
      <TopBar title="Laporan — Perkembangan Belajar" />
      <div className="grid grid-cols-3 divide-x divide-line border-b border-line">
        <Stat label="Rata-rata" value="82" />
        <Stat label="Tugas selesai" value="81%" />
        <Stat label="Kehadiran" value="94%" />
      </div>
      <div className="p-4">
        <PanelTitle>Perkembangan per pekan</PanelTitle>
        <LineChart className="h-28" />
      </div>
      <div className="border-t border-line p-4">
        <PanelTitle>Capaian per keterampilan</PanelTitle>
        <SkillProgress />
      </div>
    </Mock>
  );
}
