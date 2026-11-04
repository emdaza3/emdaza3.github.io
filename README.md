# www-emily

Emily Daza's personal website. SvelteKit, prerendered to static files, run with [bun](https://bun.sh).

```sh
bun install
bun run dev      # local dev server
bun run check    # type-check
bun run build    # static site in build/
bun run preview  # serve the build locally
```

All copy on the site is first person, in Emily's voice.

## Where things live

- **Home** (`src/routes/+page.svelte`): greeting, short intro, framed portrait, the latest piece of writing, and LinkedIn / email / phone icons (Phosphor, `src/lib/components/ContactLinks.svelte`). The intro text is `bio` and the contact details are `contact` in `src/lib/data/resume.ts`.
- **Portrait:** the photo is `src/lib/assets/emily.jpg`. The cameo frame (oval, solid line, bead ring) is `src/lib/components/Portrait.svelte` and takes the theme's text color.
- **About** (`src/routes/about/`): the resume, rendered from `src/lib/data/resume.ts` (Work, Leadership, Features, Education, Certifications). Edit the data file, not the page. Sections and entries show in the order they're listed.
- **Writing:** one markdown file per piece in `src/writing/`. The file name becomes its address (`src/writing/on-walking.md` → `/writing/on-walking/`). Each piece needs `title` and `date` (YYYY-MM-DD) in its frontmatter, and can have a `description`, which shows under the title in the list. The newest piece also appears on the home page.
- **Themes:** seven themes in `src/app.css` under `[data-theme='…']`, each a pastel and a deep tone in contrasting hues. Light-mode devices get the pastel as the background; dark-mode devices get the pair flipped. The ids, in cycle order, are in `src/lib/themes.ts`. Each page load starts at a random point in the cycle, and clicking "Emily" in the header moves to the next theme.
- **Favicon:** the Luxurious Script "E" on a rounded square in the current theme's colors (`src/lib/favicon.ts`), updated whenever the theme changes. The letter is stored as an SVG path because favicons can't load web fonts. Phones and Safari don't use swapped or SVG icons, so they get static PNGs in `static/`: `favicon-32.png` for tabs and `apple-touch-icon.png` (180px) for iPhones. `src/lib/assets/favicon.svg` is the SVG shown before JavaScript runs.
- **Phone browser color:** the `theme-color` tags tint the address bar (Chrome on Android) and status bar/toolbar (Safari) to the current theme's background, updated live with the theme (`src/lib/theme-color.ts`).
- **Link previews:** each page sets its title, description, and URL with `src/lib/components/Meta.svelte`; the layout adds the shared preview image, `static/og.jpg` (1200×630, the cameo portrait and her name in Luxurious Script). The site address lives in `src/lib/site.ts`.
- **Mobile menu:** below 40rem, the header links move into a bottom-left hamburger menu (`src/lib/components/MobileMenu.svelte`) that turns into a cross when open.
- **Fonts:** headings use Luxurious Script (`@fontsource/luxurious-script`, open-source). Body text uses Georgia, a system font on Mac, Windows, and iOS; Android falls back to its default serif.

## Deploying

Pushing to `master` deploys to GitHub Pages via `.github/workflows/deploy.yml` (built with `bun --bun`, no Node needed), served at [emilymdaza.com](https://emilymdaza.com). The domain's DNS is on Cloudflare, set up like suhit.me: four A records for the apex point at GitHub Pages (185.199.108–111.153) and `www` is a CNAME to `suhitaga.github.io`, all **proxied**. Cloudflare provides the HTTPS certificate and redirects `http://` to `https://` (Always Use HTTPS), so GitHub's own certificate and "Enforce HTTPS" setting aren't used. The `_github-pages-challenge-suhitaga` TXT record verifies the domain to the GitHub account.
