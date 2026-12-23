# Project Rules — Arabic Learning App

- Landing-page UI lives in `src/components/landing/`; routes only compose it. Why: keeps route files thin and sections reusable.
- Product previews are markup mockups in `src/components/landing/mockups.tsx`, not image files. Why: sharp at any size and swappable for real screenshots later.
- Brand colors are tokens in `src/styles.css` (`emerald`, `pink`, `ivory`, …); use `pink-deep` for pink text on light surfaces. Why: plain pink fails contrast on white.
- Arabic text always carries `lang="ar"` and `dir="rtl"`. Why: the Arabic font and shaping rules key off `lang`.
- The interest form validates with `src/lib/interest.schema.ts` on both sides and saves through `src/lib/interest.functions.ts`. Why: one rule set, no browser access to submissions.
- Database schema changes live in `supabase/migrations/` and are managed with Supabase CLI/MCP.
- Keep `SUPABASE_SERVICE_ROLE_KEY` strictly on the server (never in `VITE_*` variables or committed files).
