# Portfolio image migration

- [x] Add the first ten uploaded project images to the project's own asset storage.
- [x] Replace their Netlify image URLs without changing project content or design.
- [x] Verify the affected project cards and case studies load the local asset references.
- [x] Add the second batch of ten uploaded images (Eucalyptus, daycare directory/template, Estelar, Kennedy memories, BIM training pieces, portrait, favicon, Bogotá maps) to the same asset folder.
- [x] Point their project covers, case-study galleries, the hero portrait and the social preview image at the project's own assets.
- [x] Set the browser tab icon from the uploaded mark.
- [x] Verify cards, case studies and the mobile hero still render correctly.
- [x] Add the final six uploaded images and replace remaining Netlify project-image references.
- [x] Put Oblicua first and end the Instituto Nacional de Salud experience on August 31, 2026 (confirmed by Julie).
- [x] Verify all six case studies, catalog images and bilingual experience details.

# Catalog navigation and verified case-study content
- [x] Scroll to the catalog start when selecting any category, including the active one.
- [x] Remove future-project entries and replace pending case-study copy with factual bilingual objectives, implementation context and deliverables.
- [x] Hide unknown dates rather than inventing them; verify filters, case studies and desktop/mobile category navigation.

# Portable local images
- [x] Audit all image uses and restore all 26 original uploaded PNGs under src/assets/images.
- [x] Replace the 25 shared image sources with local imports and remove two platform-hosted social image references.
- [x] Verify every local import and all visible images with platform/old-host requests blocked; preserve the current design.

# Real contact delivery through Make
- [x] Validate and forward contact messages to the secret-backed Make webhook, without storing submissions.
- [x] Replace preview-only form states with sending, accepted and retryable-error states in both languages.
- [x] Send an authorized test through the form and verify Make accepts it; email receipt awaits Julie’s confirmation.

# Optional light appearance
- [x] Add a bilingual navbar switch with the original dark appearance as default and a cream light palette.
- [x] Apply shared theme tokens without changing portfolio content or section layouts; remember the selected appearance.
- [x] Verify switching, persistence, project pages and mobile navigation in both appearances.
