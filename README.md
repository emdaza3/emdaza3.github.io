# www-emily

Emily's website. SvelteKit, built to static files, run with [bun](https://bun.sh).

```sh
bun install
bun run dev      # local dev server
bun run check    # type-check
bun run build    # static site in build/
bun run preview  # serve the build locally
```

## Where things live

- **Pages:** `src/routes/` has home (`+page.svelte`), `about/`, and `writing/`.
- **Writing:** one markdown file per piece in `src/writing/`. The file name becomes its address (`src/writing/on-walking.md` → `/writing/on-walking/`). Each piece needs `title` and `date` (YYYY-MM-DD) in its frontmatter, and can have a `description`.
- **Themes:** background and text color pairs are in `src/app.css` under `[data-theme='…']`, and their ids are listed in `src/lib/themes.ts`. The site cycles through them in that list's order. Each page load starts at a random point in it, and clicking "Emily" in the header moves to the next one.
- **Fonts:** headings use Luxurious Script (`@fontsource/luxurious-script`, open-source). Body text uses Georgia, a system font on Mac, Windows, and iOS; Android falls back to its default serif.
