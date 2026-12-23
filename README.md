# Arabic Learning App

Landing page dan formulir minat untuk **Arabic Learning App**, platform *Personal Learning Management System* (LMS) bagi guru Bahasa Arab.

## Tech Stack

- **Framework**: TanStack Start (React 19 + TypeScript + Vite 8 + Nitro)
- **Styling**: Tailwind CSS v4 + shadcn/ui (Radix UI)
- **Validation & Data**: Zod, TanStack Query
- **Database**: Supabase (Postgres + RLS)

## Pengembangan Lokal

### 1. Instal dependensi

```sh
npm install
```

### 2. Konfigurasi environment variables

Buat file `.env.local` (di-ignore Git) untuk pengembangan lokal:

```env
SUPABASE_PROJECT_ID=your-project-ref
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_PUBLISHABLE_KEY=your-publishable-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-or-secret-key

VITE_SUPABASE_PROJECT_ID=your-project-ref
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

> Jangan simpan `SUPABASE_SERVICE_ROLE_KEY` di file yang terlacak oleh Git atau di variabel berawalan `VITE_`.

### 3. Migrasi Database (Supabase)

Skema database dikelola di `supabase/migrations/`. Untuk proyek Supabase baru, jalankan:

```sh
npx supabase link --project-ref <your-project-ref>
npx supabase db push
```

### 4. Jalankan server pengembangan

```sh
npm run dev
```

## Perintah Lainnya

| Perintah | Keterangan |
| --- | --- |
| `npm run build` | Build produksi (client + SSR + Nitro) |
| `npm run preview` | Pratinjau hasil build produksi |
| `npm test` | Menjalankan pengujian Vitest |
| `npm run lint` | Menjalankan pemeriksaan ESLint |
| `npm run format` | Memformat kode dengan Prettier |
