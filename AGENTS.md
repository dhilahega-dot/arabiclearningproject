<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Landing-page UI lives in `src/components/landing/`; routes only compose it. Why: keeps route files thin and sections reusable.
- Product previews are markup mockups in `src/components/landing/mockups.tsx`, not image files. Why: sharp at any size and swappable for real screenshots later.
- Brand colors are tokens in `src/styles.css` (`emerald`, `pink`, `ivory`, …); use `pink-deep` for pink text on light surfaces. Why: plain pink fails contrast on white.
- Arabic text always carries `lang="ar"` and `dir="rtl"`. Why: the Arabic font and shaping rules key off `lang`.
- The interest form validates with `src/lib/interest.schema.ts` on both sides and saves through `src/lib/interest.functions.ts`. Why: one rule set, no browser access to submissions.
