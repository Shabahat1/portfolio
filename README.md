# Syed Shabahat Hussain

A personal portfolio for my work in penetration testing, detection engineering and AI security.

[Live demo on GitHub Pages](https://shabahat1.github.io/portfolio/) · [Public CV](public/syed-shabahat-hussain.pdf)

![Desktop preview of the interactive portfolio](public/preview.png)

## Features

- Scroll through a network of instanced nodes with a parallax portrait. Mobile visitors get a lighter SVG scene. Reduced motion disables the WebGL canvas, smooth scrolling and animated text.
- Explore twelve skills and open six project summaries. The BOSS Linux summary lists the total and four known severity levels without estimating counts.
- Review my experience, open certification links or download my one-page CV.
- Open the terminal with the header icon or backtick key. Try `help`, `whoami`, `skills`, `projects`, `contact`, `sudo hire-me` and `clear`. Use the arrow keys for history and Escape to close the dialog. The terminal renders local text only.
- Switch between dark and light green themes. The browser remembers the choice when storage is enabled.

## Development

Use Node.js 24 and npm. From this folder run

```sh
npm install
npm run dev
```

Open the printed URL including `/portfolio/`. To test the production build locally run

```sh
npm run build
npm run preview
```

The stack includes Vite, React, TypeScript, Tailwind CSS, Three.js, React Three Fiber, Drei, React Three Postprocessing, GSAP ScrollTrigger, Lenis and Lucide. Fontsource serves Space Grotesk and JetBrains Mono locally. The desktop scene loads separately. The default uses native wheel scrolling, keeps type and the portrait at the browser’s display resolution and pauses WebGL once the hero leaves the screen. The navigation still scrolls smoothly unless reduced motion is enabled.

To try Lenis wheel smoothing and GPU post-processing on capable desktops, set `VITE_CINEMATIC=true` in `.env` and restart Vite. These extra effects can reduce frame rates, especially on integrated graphics.

## Files and customization

```text
portfolio/
  .github/workflows/pages.yml   Build and deploy GitHub Pages
  .env.example                  Optional public preferences
  .gitignore                    Local and private file exclusions
  index.html                    SEO and social preview metadata
  package.json                  Tasks and package versions
  package-lock.json             Reproducible installation
  public/
    mark.svg                    Brand icon
    portrait.jpg                Public source photograph
    preview.png                 1200 × 630 social image
    sitemap.xml                 Canonical site URL
    syed-shabahat-hussain.pdf   Public CV
  src/
    content.ts                  Profile, links, skills and case studies
    main.tsx                    Sections, theme and navigation
    Interactive.tsx             Dialogs, skills and terminal
    Portrait.tsx                Photo mask and animated rings
    Scene.tsx                   WebGL network
    motion.ts                   Scrolling, cursor and transitions
    style.css                   Typography, themes and responsive layout
  tsconfig.json
  vite.config.mjs
  README.md
```

Edit `src/content.ts` to change links, dates and project summaries. Add a project's `link` and `action` together when a public resource is available. Otherwise its dialog links to the GitHub profile. Keep client information out of the public materials.

No secrets are stored in this repository. Copy .env.example to .env to configure locally.

All `VITE_` values are public. The default contact address comes from the approved PDF's mail link at build time. To replace the CV, use the same filename, remove metadata, review its text and link targets, and set `VITE_CONTACT_EMAIL` if the new PDF stores the link differently. For hosted builds, provide the same public setting in the build environment if needed.

The source photo is publicly downloadable in full. The on-screen crop is defined in `src/Portrait.tsx`. Update the SVG mask, view box and alt text for a different subject or pose. Strip photo metadata before replacing the image and refresh the screenshot in `public/preview.png`.

## Deployment

The target project is `Shabahat1/portfolio`. Under **Settings → Pages**, choose **GitHub Actions** as the publishing source. A push to `main` or a manual run of **Publish portfolio** builds with the lockfile and uploads only `dist/`. Only the deploy job has write permissions for Pages and identity verification. See the [GitHub Pages workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

For a different repository path, change `base` in `vite.config.mjs` and update the canonical URL, Open Graph tags, sitemap and demo link. For Vercel at a domain root use `base: '/'`, build with `npm run build` and publish `dist/`.
