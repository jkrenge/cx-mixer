# CX Mixer Rebrand: Development Context

## Preview Status

The rebrand is a preview at `cxmixer.com/new/`. The homepage still runs the previous design from its own files (`index.astro`, `Base.astro`, `global.css`, `site.yaml`; see `CLAUDE.md`). The two pages share only `public/videos/`, `public/quotes/` and uncropped photos, so **new events, episodes and quotes must be added to both `site.yaml` and `rebrand.yaml`** until launch. The preview is `noindex` and nothing links to it.

### Launch (make it the homepage)

1. Copy any content added to `site.yaml` since December 2026 into `rebrand.yaml`.
2. Replace `src/pages/index.astro` with `src/pages/new.astro`.
3. Remove the `noindex` meta from `src/layouts/Rebrand.astro`, move `public/new/*` to `public/` and drop `new/` from the four paths in that layout.
4. Delete `Base.astro`, `global.css`, `site.yaml`, `public/cxmixer_*.svg` and the uncropped `public/photos/DSCF*.webp` that have a `-crop` twin.
5. Replace `CLAUDE.md` with this file, minus this section, and update `README.md`.

The home link, share URL and form return address follow the page's own path, so they need no change.

## What This Is

Single-page Astro static site for CX Mixer, a podcast and event series for e-commerce CX leaders. Hosted by Larry Thoma. Deployed to GitHub Pages at the custom domain `cxmixer.com`.

## Architecture

- **Single page, one component per section:** `src/pages/new.astro` only stacks the sections from `src/components/`: Hero, Intro, Mixer, Events, Brands, Gallery, Collective, Podcast, Quotes, Sponsors, About, Contact. Each component holds its markup, scoped `<style>` and `<script>`. No routing, no subpages.
- **Content from YAML:** All copy, data, and links live in `src/content/rebrand.yaml`. `src/content/rebrand.ts` parses it once (Vite `?raw` + `js-yaml`) and exports `site`; components import that. Edit YAML to change content, not templates.
- **Layout:** `src/layouts/Rebrand.astro` handles head/meta, fonts, skip link, header, mobile menu, footer, scroll-to-top on load (skipped when the URL has a `#hash`) and the sticker observer.
- **Styles:** `src/styles/rebrand.css` holds tokens and shared classes only. Section CSS is scoped in its component.
- **Assets:** CI vectors and textures live in `src/assets/` and are imported through Vite (`import Logo from '../assets/brand/logo-primary.svg'` gives an inline component; `.src` gives a URL for `<img>`). Photos and videos stay in `public/`.
- **No build tools beyond Astro:** No Tailwind, no PostCSS, no UI libraries. Just Astro + CSS + vanilla TS + js-yaml.

## Key Conventions

- **Base URL:** Site is served from the root (no `base` in `astro.config.mjs`). `public/` files use `` `${import.meta.env.BASE_URL}filename` ``; `src/assets` files go through imports. Moving to a subfolder only needs `base` set in the config.
- **Fonts:** Brand fonts are Trump Gothic Pro (display) and Area Inktrap Extended (body). Until they are licensed, Google Fonts stand-ins load: League Gothic and Mona Sans at `font-stretch: 125%`. `--font-display` / `--font-body` name the brand font first. To switch, put the Adobe Fonts web project ID in `meta.adobe_fonts_kit` in YAML; the layout then loads `use.typekit.net/<kit>.css`. Empty = stand-ins.
- **Tokens (`:root`):** `--pink --orange --blue --green --white --ink --paper`, `--line` (1.5px), `--hdr` (72px), `--sp-*` spacing, `--gutter`, `--max-w`, `--r-pill`, `--r-window` (the only radii), `--fast/--med/--slow`, `--ease/--ease-bounce`.
- **Shared classes:** `.ground-{pink,orange,blue,green,white,paper}` (background + `--fill`, the headline colour for that ground), `h1, h2, .display` (outlined uppercase headline), `.sub` (lowercase black sub-headline), `.container`, `.section` (padding + black bottom line), `.mosaic` + `.tile` (grid with single black hairlines between cells), `.btn` + `.btn--{green,pink,orange,blue}`, `.chip`, `.window` + `.window__bar` (browser frame with three dots), `.photo` (outline + grain), `.pattern-{zebra,stripes,shapes,dots,tunnel,clouds}`, `.sticker` / `.sticker.slap` (one-shot stick-on when scrolled into view, angle from `--rot`), `.sr-only`.
- **Focus:** 3px black outline, 3px offset, white halo. Keep it.
- **Mobile scroll spy:** At <= 768px, a rAF scroll loop (in `Events.astro`, for the whole page) gives the one element nearest the viewport centre `.scroll-active`; sections style it like hover. Targets: `.events__card, .yt-card, .quotes__card, .collective__pill`.
- **Removed in the rebrand (don't bring back):** purple/neon palette, Satoshi, Outfit and Fraunces, `*emphasis*` in YAML titles, `.reveal` scroll reveals, the page-wide grain overlay, `cxmixer_wordmark.svg` / `cxmixer_splash.svg`, Formspree.

## CI Rules (brand guide)

- **Colours only:** pink `#FB85E3`, orange `#FCC700`, blue `#82D6F6`, green `#B8FB56`, white, black, page grey `#F2F2F2`. No tints, gradients, glows, blur or shadows.
- **Black is only for type and lines.** No black or dark sections, cards or footer. Text is black on every ground.
- **Headlines:** uppercase, black outline, palette fill. Sub-headlines lowercase solid black. Playful words and stickers are the official vectors, never live type. **Logo:** never rearrange, recolour, stretch, rotate or shadow. Logos keep their delivered colours. Primary logo preferred, horizontal in the header, icon only for favicon-like uses.
- **Official vectors** are extracted from the CI, never redrawn: `src/assets/brand/` (logo-primary, logo-horizontal, icon), `words/`, `stickers/`, `shapes/` (Mixer confetti), `patterns/`, `icons/`. Photos: thin black outline, square corners, grain (`.photo`).

## Content System (rebrand.yaml)

```yaml
meta:          # Title, description, adobe_fonts_kit
links:         # spotify, youtube, linkedin, instagram, sponsor_video (embed URL)
nav, nav_cta:  # Header links + CTA (also used in footer and mobile menu)
hero:          # title (sr-only h1; art is fixed), title_em, subtitle, CTAs, listen_label, video labels
intro:         # Title, body, cta + features (icon, title, desc)
mixer:         # Title + button label for the confetti tile
events:        # Title, subtitle, cta + cards (type, name, desc, status, url, featured)
brands:        # Title + names (marquee)
gallery:       # Title + photos (filenames in public/photos/)
collective:    # Title, body, quote, notifications + values (icon, text), cta
podcast:       # Title, subtitle, season labels + season1/season2 episodes
quotes:        # text, name, role, photo, url, accent (true = wide card)
sponsors:      # Title, body, cta
about:         # Title, body_1, body_2, link_label + team
contact:       # Title, subtitle, form_action, inquiry_types, submit, success text
footer:        # Tagline
```

**Icon names** (`icon:` fields, files in `src/assets/icons/`): events conversations community nosales handshake insight star hot-take mic invite generous real useful respect relationships spotify youtube linkedin instagram play arrow sound-off. Plain text only in YAML: no Markdown, no `*emphasis*`.

### Dynamic rendering from YAML

- **Events:** Tickets with zigzag edges, ground colour cycles per card. 1-2 cards get a narrower grid; 3+ auto-fit (min 17rem). `featured: true` adds the HI sticker. Whole card links to `url`.
- **Collective notifications:** A tumbling stack of pills, colours and lean cycle by index.
- **Podcast episodes:** `.window` cards, thumbnails from `img.youtube.com/vi/{id}/maxresdefault.jpg`.
- **Quotes:** Mixed-colour mosaic, avatars from `public/quotes/{photo}.webp`, linked to the post.
- **Gallery:** Dense photo mosaic; some photos go 2x2, picked at build time so no holes are left.
- **Team:** Cards from `about.team`, headshots from `public/photos/{photo}.webp`.

## Media Handling

- **Raw originals** go in `public/raw_photos/` and `public/raw_videos/` (gitignored). **Gallery photos** go in `public/photos/` as landscape webp, about 524x400 (the template assumes that ratio; `object-fit: cover` crops the rest):
  ```sh
  node -e "require('sharp')('public/raw_photos/IMG.jpg').resize(524,400,{fit:'cover'}).webp({quality:72}).toFile('public/photos/IMG.webp')"
  ```
- **Headshots** go in `public/photos/` as square webp (400-600px). **Videos** go in `public/videos/` (mp4, h264, 720p):
  ```sh
  ffmpeg -i raw.mp4 -c:v libx264 -preset slow -crf 26 -vf "scale=1280:720" -c:a aac -b:a 128k -movflags +faststart output.mp4
  ```
- **Quote avatars** go in `public/quotes/` as 120px webp:
  ```sh
  node -e "require('sharp')('public/quotes/Name.jpg').resize(120,120,{fit:'cover'}).webp({quality:80}).toFile('public/quotes/Name.webp')"
  ```

## Content Updates

All content changes go through `src/content/rebrand.yaml`. Push to `main` (auto-deploys via GitHub Actions) or edit the file on GitHub and commit.

### Adding a podcast episode
Add to `podcast.season1` or `podcast.season2`:
```yaml
- id: "youtube_video_id"
  title: "Episode Title"
  guests: "Guest A & Guest B"
  ep: "Ep N"
```

### Adding a testimonial
Compress the profile photo to a 120px webp in `public/quotes/`, then add to `quotes`:
```yaml
- text: "Quote text here"
  name: "Person Name"
  role: "Title, Company"
  photo: "Filename_Without_Extension"
  url: "https://linkedin.com/posts/..."
  accent: false  # true = wide card with larger text
```

### Adding an event
Add to `events.cards`:
```yaml
- type: "Event Type"
  name: "Event Name"
  desc: "Description"
  status: "Mon, Jan 11, 2027 - 5–7pm"  # date - time
  location: "Venue area, City"  # optional
  url: "https://luma-or-event-link"  # leave out to show "RSVP coming soon"
  featured: true  # optional, adds the sticker
```

### Adding event photos
Compress raw JPGs from `public/raw_photos/` to `public/photos/` (see above), then add each filename (no extension) to `gallery.photos`.

### Adding a team member
Add to `about.team` (square headshot in `public/photos/`):
```yaml
- name: "Person Name"
  role: "Their Role"
  bio: "Short bio"
  photo: "filename_without_extension"
  linkedin: "https://linkedin.com/in/..."
```

## Interactive Features

- **Hero:** CSS-only entrance, once: logo contour pops, letters inflate one after another, word tiles flip in; then only the clouds drift.
- **Hero video:** Muted autoplay loop. A real `<button>` over it restarts it with sound and controls; on end it returns to the muted loop.
- **Mixer:** Pointer/finger stirs the confetti (springs home, spins); the button whirls everything. rAF runs only while pieces move. Reduced motion = still picture, no button.
- **Brands marquee:** Two opposite rows; pauses on hover and with the visible Pause/Play button. Duplicates are `aria-hidden`.
- **Photo lightbox:** Native `<dialog>`: Esc, Close button or a click on the ground closes it.
- **Stickers:** `.sticker.slap` stick on once via IntersectionObserver in the layout; visible without JS and under reduced motion.
- **Mobile menu:** Full-screen colour tiles, `aria-expanded`, Esc closes, hidden from tab order when closed.
- **Contact form:** FormSubmit redirects to `?sent=1`; the page then shows the success panel instead of the form and cleans the URL.

## Deployment

Push to `main` auto-deploys via `.github/workflows/deploy.yml` (Node 24, GitHub Pages, ~35 s; `workflow_dispatch` too).

## External Services

- **FormSubmit** — contact form backend (`contact.form_action`, a hashed address forwarding to Larry). Honeypot `_honey`, hidden `_subject`, `_template`, `_captcha`, `_next` fields. Never submit the live form in tests.
- **YouTube** — podcast thumbnails + sponsor video iframe (`links.sponsor_video`).
- **Spotify, Instagram** — linked only (hero, podcast, contact, footer). **LinkedIn** — testimonials link to posts, team cards to profiles.
- **Google Fonts** (League Gothic + Mona Sans stand-ins), **Adobe Fonts** (optional kit, see Fonts).

## File Structure

```
src/
  content/rebrand.yaml        # ← ALL site content lives here
  content/rebrand.ts          # Parses the YAML once, exports `site`
  components/*.astro       # One file per section
  layouts/Rebrand.astro       # Head, header, menu, footer, sticker observer
  pages/new.astro        # Stacks the sections
  styles/rebrand.css        # Tokens + shared classes
  assets/                  # brand/ (logos, icon.svg favicon) words/ stickers/ shapes/ patterns/ icons/
public/new/                # favicon.ico, favicon.svg, apple-touch-icon.png, og.png
  photos/ videos/ quotes/  # Gallery photos + headshots, hero video, avatars
  raw_photos/ raw_videos/ quote_input/   # (gitignored)
```
