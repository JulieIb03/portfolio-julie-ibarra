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

- Modular portfolio data lives in `src/data/` (`disciplines.ts`, `projects.ts`, `profile.ts`, `portfolio-categories.ts`) so case studies, discipline taxonomy, and bio entries can be updated independently of UI sections in `src/components/codex/`.
- Every project case study is accessible both via the quick-inspect modal on `/` and as a deep-linkable route at `/work/$slug` (`src/routes/work.$slug.tsx`).
- Hero descriptions are localized through `LanguageProvider`; English is the default interface language, and data-localization modules translate projects, categories and profile entries without changing the current route.
- Scroll parallax and entrance reveals use GSAP ScrollTrigger gated by `gsap.matchMedia()` and `prefers-reduced-motion`, paired with Framer Motion `<MotionConfig reducedMotion="user">` for UI transitions.
- Original About/Resume copy is isolated in `src/data/original-profile.ts`, while all sections share `.site-container`/`.site-inner` alignment tokens and Inter/Manrope typography so visual alignment and headings stay consistent across the homepage.
- My Work uses a catalog-only state and a persistent bookshelf with grouped desktop shelf rows flattened into one touch-scroll row below 1024px; keep smaller-screen navigation in the same block formatting context as the whole open book so it stays sticky throughout the catalog.
- Mount the layered hero only at desktop widths using a hydration-safe media-query subscription so smaller screens do not load the decorative images or run their parallax.

- Public library filters live in `portfolio-categories.ts` independently of archived case-study discipline metadata; derive overlapping memberships from verified disciplines and documented UX work so source project facts and deep links remain intact.
- Keep original project PNG files in `src/assets/images/` and expose their bundler-imported URLs through `src/data/project-images.ts`; never use platform-only asset URLs or the old portfolio image host, so images work on independent deployments. Existing unused asset pointers are historical metadata; do not delete their CDN objects because prior deployments still use them.
- Bind original bilingual resume copy to each experience entry with `resumeCopyKey`, never its array index, so reordering employers cannot swap their roles or dates.
- Keep bilingual case-study objectives, approaches and deliverables in `src/data/project-details.ts`, keyed by project slug, so factual editorial content can be completed independently of project media and links.
- Category selection scrolls to `library-stage` using the measured sticky shelf offset, including the horizontal shelf height on smaller screens, so navigation never hides the start of the catalog.
- Contact submissions use a public POST server function with server validation and a honeypot, forwarding JSON to Make through MAKE_CONTACT_WEBHOOK_URL; never expose the webhook, store submissions, or claim email receipt merely from webhook acceptance. Independent deployments need this server environment variable too.
- Share appearance through ThemeProvider and root CSS token overrides; read storage only after hydration and persist explicit switch changes so both themes apply consistently to home, dialogs and case studies without altering layouts.
