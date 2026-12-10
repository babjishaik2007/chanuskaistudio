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

## Project rules

- Business content (name, contact and social links, services, Instagram reel codes, packages, designer credit, WhatsApp message wording) lives only in `src/lib/studio.ts`; pages import it. Why: one place to change a detail or number.
- Showcase videos are Instagram reel embeds built with `reelEmbedUrl()` from the codes in `REELS`, lazy-loaded in a reserved 9:16 box. Why: the owner's videos live on Instagram, not in the project.
- `/rate-card` stays only as a permanent redirect to `/`. Why: the page was published before it was removed.
- All WhatsApp links are built with `waLink()` from `src/lib/studio.ts`, never hand-written URLs. Why: the number and encoding stay consistent and tested (`src/test/studio.test.ts`).
- Shared site chrome and building blocks are in `src/components/site/`; Header, Footer and the floating WhatsApp button render once in `src/routes/__root.tsx`. Why: every page gets them.
- The site is dark-only: tokens sit in `:root` in `src/styles.css` with no `.dark` block. Why: one cinematic theme, no toggle.
- Images are generated stills stored as WebP in `src/assets/` and imported by pages. Why: small files, bundled URLs.
