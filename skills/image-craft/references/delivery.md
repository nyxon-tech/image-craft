# Saving and using the images

From an accepted master to files a project can ship: names, folders, the sidecar, web formats, exact sizes, alt text, and what to say about where the picture came from.

## Contents

- [Masters and web files](#masters-and-web-files)
- [Names](#names)
- [The sidecar](#the-sidecar)
- [Making web files](#making-web-files)
- [Cleaning a cutout](#cleaning-a-cutout)
- [Sizes](#sizes)
- [Where images live in a project](#where-images-live-in-a-project)
- [In the page](#in-the-page)
- [Alt text](#alt-text)
- [Saying it is generated](#saying-it-is-generated)

## Masters and web files

Two kinds of file, kept apart:

- A **master** is the PNG exactly as the tool made it, with its `.prompt.json` sidecar. The helper writes both to the folder given as `--out`. Use the folder the style file names under "Where files go"; without one, use `design/images/` at the project root.
- A **web file** is derived from a master: cropped, resized, re-encoded. Only web files are referenced by the site.

What goes into version control:

| File | Commit it? | Why |
| --- | --- | --- |
| Web files | yes | the site needs them |
| Sidecars (`*.prompt.json`) | yes | the record of how each image was made |
| Anchors named in the style file | yes, as a full-size JPEG at quality 90 (PNG when it has transparency) | other people and later sessions need them as references |
| Raw master PNGs | no by default: add the masters folder's `*.png` to `.gitignore` | each is 2 to 4 MB and bloats history for good; a re-encoded file is all the repository needs |

A file that came out of an external tool goes into a repository only after it has been re-encoded by a tool you chose. That gives a file that holds pixels and nothing else, at a size worth committing. If the team wants the raw masters versioned, that is their decision to record in the style file.

## Names

- Lowercase words joined by hyphens, naming what the picture shows or where it goes: `hero-pricing.png`, `empty-state-inbox.png`, `riso-lighthouse.png`. Two to four words.
- Web files add what distinguishes them: `hero-pricing-1600.avif`, `hero-pricing-800.webp`, `og-pricing.jpg`.
- A retake keeps the name and gains a version: `hero-pricing-v2.png`. The helper does this by itself and never overwrites. When the image is accepted, delete the rejected takes and their sidecars, and keep the accepted file under the plain name.
- No dates, no "final", no "new" in names; the sidecar holds the date.

## The sidecar

Beside every master the helper writes `<name>.prompt.json`:

```json
{
  "file": "riso-lighthouse.png",
  "created": "2026-12-07T19:14:04.747Z",
  "aiGenerated": true,
  "generator": "OpenAI Codex CLI built-in image generation (codex-cli 0.174.0)",
  "width": 1122,
  "height": 1402,
  "prompt": "Tall portrait image, 4:5.\n\nA two-colour risograph print of a lighthouse…",
  "references": [],
  "brief": "brief.md"
}
```

It is the answer to "how was this made, and can we make another like it". Keep it with the master through renames. When you make an image by hand without the helper, write the same fields yourself.

## Making web files

Use the image tool the project already has; when it has none, use one that is already on the machine. Each command below was run on a generated image and does two things at once: fits the picture to an exact size and re-encodes it.

First look at what the project already does. When the slot has siblings (other post headers, other cards), match their format, pixel size and naming instead of choosing your own. Otherwise work out the widest size the slot is drawn at from the CSS, and export that width and twice that width, never wider than the master.

**sharp** (Node; present in most Next.js, Astro and Vite projects)

```bash
# cover-crop to an exact size
node -e "require('sharp')('design/images/hero.png').resize(1200,630,{fit:'cover',position:'attention'}).webp({quality:80}).toFile('public/images/og-hero.webp')"
# shrink to a width, keep the ratio
node -e "require('sharp')('design/images/hero.png').resize({width:1600,withoutEnlargement:true}).avif({quality:55}).toFile('public/images/hero-1600.avif')"
```

`position:'attention'` crops towards the most interesting region; use `'centre'`, `'left'`, `'top'` and so on to choose yourself. For JPEG use `.jpeg({quality:82,mozjpeg:true})`, and add `.flatten({background:'#ffffff'})` first when the master has transparency.

**Pillow** (Python)

```python
from PIL import Image, ImageOps
im = Image.open("design/images/hero.png")
ImageOps.fit(im, (1200, 630), Image.LANCZOS, centering=(0.5, 0.5)).save("public/images/og-hero.webp", quality=80)
im.thumbnail((1600, 1600), Image.LANCZOS); im.save("public/images/hero-1600.webp", quality=80)
```

`centering=(x, y)` moves the crop window: `(0, 0.5)` keeps the left edge. For JPEG add `.convert("RGB")` before `.save(..., quality=82, optimize=True)`. Recent Pillow also saves `.avif` (`quality=60`).

**ffmpeg**

```bash
ffmpeg -y -i design/images/hero.png -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -q:v 3 public/images/og-hero.jpg
ffmpeg -y -i design/images/hero.png -vf "scale=1600:-2" -c:v libwebp -quality 80 public/images/hero-1600.webp
```

**ImageMagick 7**

```bash
magick design/images/hero.png -resize "1200x630^" -gravity center -extent 1200x630 -strip -quality 80 public/images/og-hero.webp
```

All four drop embedded metadata by default (ImageMagick with `-strip`). Not available: none of them? Then ask before installing one; `npm install --no-save sharp` in the project is the lightest.

Choosing the format and quality:

| Image | Format | Start at |
| --- | --- | --- |
| Photograph, painterly or textured illustration | AVIF, with a WebP or JPEG fallback | AVIF 50–60, WebP 78–82, JPEG 80–85 |
| Flat illustration, few colours, hard edges | WebP | 85–90, or lossless when edges show ringing |
| Cutout with transparency | WebP or PNG | WebP 85–90 with alpha |
| Open Graph and other social images | JPEG, or PNG for flat art | JPEG 82; many crawlers do not accept WebP or AVIF |

Then look at the result: open the WebP or JPEG with your file-reading tool, and check an AVIF in the browser if the tool cannot open it. Useful targets for photographs and smooth illustration: a content-width hero at 1,600 px in 100 to 250 KB, a card image in 30 to 80 KB, an Open Graph image under 300 KB.

Grain is the exception. Halftone dots, paper grain and film grain turn to mush at low quality and compress badly at high quality: a 900 px wide risograph print needed about 400 KB as WebP at quality 82. Keep the texture, accept the larger file, and say the size in your report.

Upscaling is not offered here: a master's long edge is about 1,250 to 1,700 px, and stretching it far beyond that shows. Use it at up to about twice its width on screen at most, and prefer layouts that do not need more.

## Cleaning a cutout

A transparent result has a real alpha channel with two usual flaws: stray specks away from the subject, and solid areas that are almost, not fully, opaque. This removes both and writes two previews; it was run on a generated cutout.

```python
from PIL import Image, ImageChops, ImageFilter

im = Image.open("design/images/sticker.png").convert("RGBA")
a = im.getchannel("A").point(lambda v: 0 if v < 24 else (255 if v > 232 else v))   # snap near-empty and near-solid
solid = a.point(lambda v: 255 if v > 127 else 0)
body = solid.filter(ImageFilter.MinFilter(7)).filter(ImageFilter.MaxFilter(9))     # drops specks under ~7 px, keeps the subject
im.putalpha(ImageChops.darker(a, body))
im.save("design/images/sticker-clean.png")

for name, bg in (("dark", (16, 16, 20, 255)), ("light", (250, 250, 250, 255))):
    canvas = Image.new("RGBA", im.size, bg)
    canvas.alpha_composite(im)
    canvas.convert("RGB").save(f"design/images/sticker-on-{name}.png")
```

Then open both previews and check: the four corners are empty, no specks float around the subject, no coloured fringe shows on either background, and thin parts of the subject survived. A subject with parts thinner than about 7 pixels needs a smaller filter size (`5` and `7`). Delete the previews afterwards.

## Sizes

Generate at the nearest shape, then crop to the final size. Sizes marked † come from the platform's own documentation; the others are the sizes in common use, so confirm them when a platform matters to the project.

| Use | Final size | Generate as | Notes |
| --- | --- | --- | --- |
| Open Graph link preview (Facebook, LinkedIn, Slack, WhatsApp, Telegram, iMessage) | 1200 × 630 † | 16:9 | JPEG or PNG. Under 300 KB also satisfies WhatsApp. Keep the subject and any text in the middle 80%: some platforms crop to a square. |
| X large image card | 1200 × 630 | 16:9 | shares the Open Graph image; up to 5 MB † |
| GitHub repository social preview | 1280 × 640 † | 16:9 | under 1 MB †; uploaded in the repository's settings |
| LinkedIn post image | 1200 × 627 † | 16:9 | |
| Instagram feed, portrait | 1080 × 1350 | 4:5 | the profile grid shows a 3:4 centre crop |
| Instagram feed, square | 1080 × 1080 | 1:1 | |
| Story, Reel cover, any vertical video cover | 1080 × 1920 | 9:16 | keep text clear of the top and bottom sixth |
| YouTube thumbnail | 1280 × 720 or larger, 16:9 † | 16:9 | |
| Pinterest pin | 1000 × 1500 † | 2:3 | |
| Product Hunt gallery | 1270 × 760 † | 16:9 | |
| Blog or documentation header | the layout's own width × ratio | 16:9 or 3:2 | export at 1× and 2× of the slot when the master allows |
| App or PWA icon | 512 × 512 and 192 × 192 | 1:1 | for a maskable icon keep everything important inside a centred circle 80% of the width † |
| Apple touch icon | 180 × 180 | 1:1 | opaque background; the system rounds the corners |
| Favicon | an SVG and a 32 × 32 `.ico` | drawn, not generated | |

## Where images live in a project

| Stack | Web files go in | Referenced as |
| --- | --- | --- |
| Next.js | `public/images/` for plain URLs; beside the component for imported images | `/images/hero.avif`, or `import hero from './hero.png'` with `next/image`, which sets width and height itself |
| Astro | `src/assets/` for processed images, `public/` for files that need a fixed URL such as Open Graph images | `import` with `<Image />` or `<Picture />`; `/og.jpg` |
| Vite, React, Vue | `src/assets/` | `import url from './hero.webp'` |
| SvelteKit | `src/lib/assets/`; `static/` for fixed URLs | `import`, or `<enhanced:img>` |
| Nuxt | `assets/` for processed images, `public/` for fixed URLs | `~/assets/…`; `/og.jpg` |
| Static site | `images/` beside the HTML | relative paths |
| GitHub README | `assets/` or `docs/` in the repository | relative path in an `<img>` with a `width` attribute |

Follow the project's existing convention where it has one: the folder, the format, and the keys sibling pages use to point at an image (`image:` and `imageAlt:` in front matter, a field in a data file). This table is for when it has none. An Open Graph image needs an absolute `https` URL in its meta tag.

## In the page

```html
<picture>
  <source type="image/avif" srcset="/images/hero-800.avif 800w, /images/hero-1600.avif 1600w" sizes="(max-width: 800px) 100vw, 800px">
  <source type="image/webp" srcset="/images/hero-800.webp 800w, /images/hero-1600.webp 1600w" sizes="(max-width: 800px) 100vw, 800px">
  <img src="/images/hero-800.jpg" width="1600" height="900" alt="…" fetchpriority="high">
</picture>
```

- Always set `width` and `height` to the file's real proportions, so the page does not jump when the image loads.
- The one image at the top of the page gets `fetchpriority="high"` and no lazy loading; every image further down gets `loading="lazy"`.
- A framework's image component does most of this; use it when the project already does.
- One modern format plus the JPEG in `<img>` is enough for most pages; add the second `<source>` only where the saving matters.
- `sizes` says how wide the slot is drawn at each breakpoint, read from the CSS: `(max-width: 760px) 100vw, 460px`.
- Text over an image needs checking for contrast on the real picture, at phone and desktop width.

## Alt text

Write it from the finished picture and its job on the page, not from the prompt.

| The image | Alt text |
| --- | --- |
| Carries information the text does not | one or two sentences saying what it shows that matters here |
| Is decoration, or repeats the text beside it (a mood picture beside a headline often is) | `alt=""`, present but empty |
| Is a link or button | where it goes or what it does |
| Contains words | those words |
| Is a diagram or chart | a short alt, with the full content in the page text |

No "image of" or "picture of", no keyword lists, no style description unless the style is the point. Write it in the language of the page.

## Saying it is generated

- The sidecar's `aiGenerated: true` is the project's own record. Keep it.
- The master as it left the tool may carry embedded provenance metadata; re-encoding drops it. That is another reason the untouched master is kept, and the reason the record lives in the sidecar.
- Never caption or describe a generated picture as a photograph of a real thing, place, product, event or person. On a page where a reader could take it for one (a team page, a product gallery, a news post), say that it is an illustration or AI-generated, in the caption or nearby.
- Several platforms ask creators to label realistic AI-generated media when posting. When the user posts such an image, remind them; the label is theirs to apply.
