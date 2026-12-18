# Contributing to Lumio OS

## Before editing

- Check the repository map in `README.md`.
- Confirm whether the file is canonical, generated, or a standalone app module.
- Search for references before renaming or moving a file.

## Making a change

1. Edit `index.html` for desktop-shell changes or the relevant file under `apps/` for app-specific changes.
2. Keep shared styles and behavior in the existing `Assets/` resources when appropriate.
3. Preserve app IDs, paths, and versioned URLs unless the change explicitly includes updating every reference.
4. Run:

   ```bash
   node scripts/build-lumio.mjs
   node scripts/validate-site.mjs
   ```

5. Review generated manifest changes; do not hand-edit generated JSON.
6. Push to `main` and verify the Pages deployment completed successfully.

## File naming

- Use descriptive, stable names.
- Keep existing public filenames unchanged.
- Prefer lowercase, hyphen-separated names for new utility files.
- Use SVG for scalable interface icons and artwork where practical.
