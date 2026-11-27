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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project Architecture

- Modular portfolio data lives in `src/data/` (`disciplines.ts`, `projects.ts`, `profile.ts`) so case studies, discipline taxonomy, and bio entries can be updated independently of UI sections in `src/components/codex/`.
- Every project case study is accessible both via the quick-inspect modal on `/` and as a deep-linkable route at `/work/$slug` (`src/routes/work.$slug.tsx`).
- The requested Spanish Hero statement is shared across languages; English is the default portfolio interface language; `LanguageProvider` supplies shared UI copy while data-localization modules translate projects, categories and profile entries without changing the current route.
- Scroll parallax and entrance reveals use GSAP ScrollTrigger gated by `gsap.matchMedia()` and `prefers-reduced-motion`, paired with Framer Motion `<MotionConfig reducedMotion="user">` for UI transitions.
- Original About/Resume copy is isolated in `src/data/original-profile.ts`, while all sections share `.site-container`/`.site-inner` alignment tokens and Inter/Manrope typography so visual alignment and headings stay consistent across the homepage.
- The My Work section uses a persistent library bookshelf (`LibraryBookshelf`, `LibraryProjectCard`, `src/lib/library-state.ts`) paired with functional two-page open-book content and a Framer Motion stage transition so visitors switch categories without losing scroll context; keep mobile navigation in the same block formatting context as the entire book, with its own touch-scroll area, so sticky navigation is not constrained to a separate grid row.
