# CX Mixer Website

Single-page marketing site for **CX Mixer**, a podcast, event series and community for e-commerce CX leaders. Hosted by Larry Thoma.

**Live site:** [cxmixer.com](https://cxmixer.com/)

Conventions, brand rules and how each section renders are in [CLAUDE.md](CLAUDE.md).

## Stack

- **Astro**: static site generator, plain CSS and vanilla TypeScript
- **GitHub Pages**: hosting, auto-deploys on push to `main`
- **FormSubmit**: contact form backend
- **js-yaml**: YAML content loading at build time

## Quick Start

```sh
npm install
npm run dev        # http://localhost:4321/
npm run build      # outputs to ./dist/
```

## Editing Content

**All site copy lives in [`src/content/rebrand.yaml`](src/content/rebrand.yaml).** Edit it on GitHub (pencil icon) and commit; the site rebuilds and deploys in about 35 seconds.

It holds the hero text, event cards, brand names, podcast episodes (YouTube IDs), quotes, team bios, contact form settings and all external links. Plain text only: no Markdown. Entry formats for events, episodes, quotes, photos and team members are in [CLAUDE.md](CLAUDE.md#content-updates).

## Project Structure

```
src/
  content/rebrand.yaml     # ALL editable content
  content/rebrand.ts       # Parses the YAML once
  components/*.astro       # One file per section
  layouts/Rebrand.astro    # Head, header, menu, footer
  pages/index.astro        # Stacks the sections
  styles/rebrand.css       # Tokens + shared classes
  assets/                  # Logos, words, stickers, shapes, patterns, icons
public/
  favicon.*, apple-touch-icon.png, og.png
  photos/                  # Gallery photos + headshots (webp)
  videos/                  # Hero video (mp4)
  quotes/                  # Quote avatars (webp)
```

## Sections

Hero, Intro, Mixer (interactive confetti), Events, Brands marquee, Gallery, Collective, Podcast, Quotes, Sponsors, About, Contact.

## Links

- [YouTube](https://www.youtube.com/@CXMixer)
- [Spotify](https://open.spotify.com/show/4a2lEUxl4dGm4CqdNm3HvZ)
- [LinkedIn](https://www.linkedin.com/company/the-cx-mixer/)
- [Instagram](https://www.instagram.com/cxmixer)
