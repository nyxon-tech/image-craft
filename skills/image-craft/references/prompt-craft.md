# Prompt craft

How to write the prompt for one image. The model behind Codex's image tool reads prose well and follows concrete description closely, so a prompt is a short written picture, not a list of keywords.

## Contents

- [The anatomy of a prompt](#the-anatomy-of-a-prompt)
- [How much to add](#how-much-to-add)
- [Shape and size](#shape-and-size)
- [Composition zones](#composition-zones)
- [Vocabulary](#vocabulary)
- [Exclusions](#exclusions)
- [Text inside an image](#text-inside-an-image)
- [Transparent backgrounds](#transparent-backgrounds)
- [A set that looks like one family](#a-set-that-looks-like-one-family)
- [Changing an existing image](#changing-an-existing-image)
- [Recipes by kind of image](#recipes-by-kind-of-image)

## The anatomy of a prompt

Write these parts, in this order, as plain sentences. Leave out a part only when it truly does not apply.

1. **Shape.** The first line states orientation and ratio: `Wide landscape image, 16:9.`
2. **What it is.** The medium and the use in one sentence: "A studio product photograph of…", "A two-colour risograph print of…", "A flat vector spot illustration for an empty state…". The intended use sets the level of polish.
3. **Subject.** What is in the picture, with the exact materials and the state it is in: "a small beige 1980s terminal, cream keys, fine dust and slight yellowing on the plastic". Name the material, never only the object.
4. **Composition.** Where things sit in the frame, the viewpoint, and where the empty space is. See [composition zones](#composition-zones).
5. **Light.** Where it comes from, how hard it is, what colour: "one large softbox from the upper left, a faint warm rim light from behind".
6. **Colour.** A named palette of two to five colours, each tied to something: "terracotta walls, sage green shelves, one mustard yellow lamp".
7. **Finish.** What the surface of the image itself is like: film grain, paper texture, halftone dots, brush marks, clean matte render.
8. **Exclusions.** One short closing line of what must not appear.

A complete example:

```text
Wide landscape image, 16:9.

A studio product photograph of an invented desk object: a small beige 1980s computer terminal that is
also an instant camera. It has a curved glass screen glowing soft amber, chunky cream keys, and a wide
slot under the screen from which a square colour print is sliding out, half ejected. The print shows a
mountain lake at sunrise. The object sits on a seamless warm grey paper backdrop, turned three quarters
to the left, with empty backdrop filling the right third of the frame.

Lighting is one large softbox from the upper left with a faint warm rim light from behind, giving soft
shadows and gentle reflections on the plastic and the glass. Shot on a 90mm lens at f/8, the whole
object in focus, natural colour, fine dust and slight yellowing on the plastic so that it looks used
and real.

Empty backdrop only around the object: no people, no hands, no brand names, no logos, no readable text
anywhere, no watermark.
```

Three habits do most of the work:

- **A specific reference beats adjectives.** "A 1970s university lecture handout, mimeographed in purple ink" fixes palette, type, texture and restraint in one phrase. "Clean, modern, elegant" describes the average of everything and returns it. Reach for a real medium, era, object or printing process.
- **Mood is translated, not stated.** "Calm" becomes "low morning light through fog, a single figure, wide empty water". Say where the light comes from, not that it is beautiful.
- **One idea per image.** A picture that must show five things shows none of them well. Split it into several images or cut.

## How much to add

Match the user's own level of detail:

- When the request is already specific, keep every detail they gave and only put it in order. Add no creative requirements of your own.
- When the request is general ("a hero image for the pricing page"), you supply the missing decisions, and you may add: viewpoint and framing, where the empty space goes, light, finish, and concrete detail that makes the scene believable.
- Never add what was not implied: a brand name, a slogan, a palette that fights the project's, extra characters, a story.

After writing, list your own additions in one line of your report ("Assumed: studio product photo, warm grey backdrop, subject left, empty right third") so the user can correct them in one sentence.

## Shape and size

The image tool has no size setting. The first line of the prompt is the only control, and the tool honours it closely. Measured results:

| First line of the prompt | Pixels returned |
| --- | --- |
| `Square image, 1:1.` | 1254 × 1254 |
| `Landscape image, 3:2.` | 1536 × 1024 |
| `Wide landscape image, 16:9.` | 1672 × 941 |
| `Tall portrait image, 4:5.` | 1122 × 1402 |

Other ratios between 1:3 and 3:1 can be asked for the same way; check the size that comes back, because it is the model's choice.

- Ask for the ratio of the slot the image will fill, or the nearest wider one, and crop afterwards. A crop needs margin: keep the subject inside the middle 80% whenever the image will be cropped to several shapes.
- The long edge comes back at roughly 1,250 to 1,700 pixels. That covers a content-width hero, a card, a social image. For a full-bleed hero on a large screen, prefer a subject that tolerates upscaling (soft backgrounds, texture) or compose it with a CSS background behind a smaller image.
- Exact pixel sizes are made in delivery by cropping and resizing ([delivery.md](delivery.md)), never by asking the model for "1200x630".

## Composition zones

Naming the regions of the frame is the strongest single lever on layout. Use plain spatial words and rough proportions; pixel values and percentages to the digit are ignored.

```text
The lighthouse stands in the lower left third. Its beam crosses to the upper right as one broad wedge.
The right half of the sky is empty and dark, kept clear for a headline that will be set later.
A band of plain paper frames the picture on all four sides.
```

- Say where the subject is, where the secondary element is, and **where nothing is**. Empty space reserved for text or UI has to be asked for, with its position and rough size.
- Give the viewpoint: eye level, low angle, top-down flat lay, high three-quarter view, isometric.
- Give the scale of the subject in the frame: "fills the frame", "small in a wide scene", "medium shot from the waist up".
- Choose left or right from the layout the image goes into. When nothing decides it, centre the subject.

## Vocabulary

Words that reliably change the result. Combine a few; a long stack of style words blurs into the default look.

**Photographs**

| To control | Say |
| --- | --- |
| Framing | close-up, medium shot, wide shot, full subject visible, top-down flat lay, low angle, aerial view |
| Lens feel | 24mm wide angle (space, slight distortion), 35mm (documentary), 50mm (natural), 85–90mm (portrait and product, flattened), macro (tiny detail) |
| Focus | shallow depth of field at f/2 with a soft background; everything in focus at f/8 |
| Light | one softbox from the upper left; window light from the side; overcast daylight; golden hour backlight; a single hard lamp with deep shadow; a red safelight |
| Film and finish | 35mm colour film with visible grain; a pushed high-ISO stock with halation around lights; medium-format clarity; a 2000s compact digital camera with direct flash |
| Realism | dust, fingerprints, wear at the edges, uneven wall paint, a slightly crooked horizon, something cut off by the frame |

Lens and film terms are cues for a look, not a simulation. The realism row is what separates a photograph from "an AI picture": real scenes are imperfect and real framing is rarely centred.

**Illustration and print**

| To control | Say |
| --- | --- |
| Medium | gouache, watercolour on cold-press paper, ink and brush, coloured pencil, linocut, risograph print, screen print, cut paper collage, flat vector |
| How colour is laid | flat fills with no outlines; loose washes that leave white paper; halftone dots; visible brush strokes; solid shapes with a grainy edge |
| Line | no line; a single-weight black outline; rough dry-brush line; fine hatching |
| Finish | paper grain, ink misregistration, slight bleed, deckled edge, matte |

**Three-dimensional looks**

| To control | Say |
| --- | --- |
| Material | matte modelling clay with fingerprints; soft vinyl toy; frosted glass; brushed aluminium; folded paper; knitted wool |
| View | isometric, high three-quarter view, straight-on product view, cutaway with two walls removed |
| Light | soft studio light with gentle contact shadows; a single warm key light |

**Graphic and abstract**

Duotone in two named colours; a blueprint with white line on deep blue; a soft gradient with fine grain; overlapping translucent shapes; a contour map; a repeating geometric pattern.

**Colour.** Name colours in words and tie each to an element. A hex code may follow the name ("coral, #FF6B4A") and the model lands close to it, but treat it as approximate: exact brand colour is a job for code, not for the image. Add "show no colour names or codes as text" when you list several, because codes are sometimes painted in as labels.

## Exclusions

The tool has no separate negative prompt. Do both of these:

1. Describe the wanted state positively inside the prompt: "an empty street at dawn" rather than "a street with no cars"; "plain cream background" rather than "no background clutter".
2. Close with one short line of hard exclusions, chosen for this image: `No people, no text, no logos, no watermark.`

Common lines worth adding: no hands (when hands are not the subject), no readable text anywhere, no border, no drop shadow, no gradient, no extra objects. A long exclusion list is a sign that the description above it is vague; sharpen the description first.

## Text inside an image

The model renders short text well and long or small text unreliably. In our tests a two-line poster title with a tagline came out letter-perfect, and so did a two-word Persian shop sign; both were a few large words.

- **Default: no text in the image.** Generate the art with empty space where the words go, and set the words in HTML, CSS or SVG. This keeps text selectable, translatable, crisp at every size, and correct. For anything longer than a short sign in Persian, Arabic, Hebrew or another script with joining or right-to-left shaping, this is the only dependable route.
- **When the text must be part of the picture** (a sign in a scene, a poster as an object, a short headline in a social card):
  - Put the exact words in double quotes and say they are verbatim: `The sign reads "OPEN LATE" exactly, once.`
  - Describe the lettering by traits: "bold condensed sans-serif capitals, cream, across the top third".
  - Keep it to a few words; at most two or three separate pieces of text.
  - Add `No other text anywhere.`
  - Afterwards read every letter, and in a joining script every dot and join. A misspelt word means a retake, not a patch: do not paint over generated lettering.
- Numbers, labels and data are invented freely by the model. Any figure that must be right is checked against the source, character by character.

## Transparent backgrounds

Ask in words, in the first lines of the prompt: `Fully transparent background.` The helper tells Codex to switch on the tool's transparency option when a prompt asks for it.

- Describe the subject as isolated: "a single object, centred, generous padding, nothing behind it, no shadow on the ground, no backing shape".
- The result is a real alpha channel, usually with flaws: stray specks away from the subject and faint fringes at edges. Clean and check it on both a light and a dark background before use ([delivery.md](delivery.md#cleaning-a-cutout)).
- A flat geometric mark (a logo, a UI icon, a simple shape) comes out with slightly irregular geometry. Draw those as SVG yourself, where every curve is exact; use generation for cutouts with real texture, such as an object, a character or a painted sticker.

## A set that looks like one family

1. Write the shared look once as a **style block**: the medium, how colour is laid, line, palette, light, finish, and what to avoid. Put it at the top of the brief, before the first `##` heading; the helper appends it to every prompt. A project that has a style file already has this block ([style-file.md](style-file.md)).
2. Keep each section to what differs: the shape, the subject, the composition.
3. For a tight match, generate the first image alone, accept it, then pass it as the **anchor** to the rest with `--ref` and say what to take from it: `Use refs/anchor.png as the style reference: the same palette, line weight, paper texture and level of detail. New subject: …`. That line goes under the style block when every image uses the anchor, or inside the one section that does. A reference without words is used loosely; the words say which qualities to copy.
4. Use the first accepted image as the anchor for all the others. Chaining each image to the one before it lets the look drift a little further each time.
5. A recurring object or invented character needs one fixed description, repeated word for word in every prompt, plus "do not redesign it".

## Changing an existing image

Pass the image with `--ref` and write the change as: what changes, then everything that stays.

```text
Landscape image, 3:2. Edit refs/workshop.png: switch the desk lamp off so that the room is lit only
by the window. Change nothing else: the same camera angle, objects, positions, colours and style.
```

One change per round. Repeat the "change nothing else" clause every time, because each edit otherwise drifts. If a region must stay identical to the pixel, composite the edited part over the original in an image tool instead of trusting the model.

## Recipes by kind of image

Each recipe lists what to decide and the usual failure.

### Photograph of a scene

Decide: the place and the moment, the viewpoint, the light source, the lens feel, the imperfections. Write it as one captured instant.
Fails when: everything is centred, clean and evenly lit. Add wear, an off-centre frame and one light with a direction.

```text
Landscape image, 3:2. A photograph of a photographic darkroom workbench under a deep red safelight.
A sheet of photo paper lies half submerged in a developer tray, the picture of a mountain ridge only
just beginning to appear on it. Bamboo tongs rest on the tray edge, water drops sit on the brushed
steel counter, an analogue timer stands out of focus behind. Shot on a 35mm lens at f/2 on a pushed
high-ISO colour film: visible grain, slight halation around the safelight, shallow depth of field,
off-centre framing with the tray cut by the left edge of the frame. No people, no hands, no text,
no logos, no watermark.
```

### Product shot

Decide: the object and its materials, the surface it stands on, the backdrop, the light set-up, the angle, how much empty backdrop and on which side.
Fails when: the object carries an invented logo or garbled label text. Ask for a blank label, or name the exact words.
For a product that exists, the generated picture is a concept, not a photo of the real item; say so wherever it is shown.

### Illustration (hero, editorial, blog header)

Decide: the medium, the single idea the picture carries, the composition with its empty zone, the palette, the finish. Show the idea through a concrete scene or object, not a literal diagram of the topic.
Fails when: no medium is named, which returns smooth digital gradients. Name a physical medium and how colour is laid.

### Spot illustration (empty state, feature card, onboarding)

Decide: one object or small scene, centred, simple, with a plain or transparent background and generous padding; the same style block across the set.
Fails when: each one is prompted separately without a style block and they do not match.

### Icon

A UI icon or a logo is drawn as SVG. Generate only illustrative icons: an app icon with depth and material, a game item, a painted badge.
Decide: the object, the material, the viewpoint (straight-on), the background (a solid colour that is named, or transparent), padding, readability at small size.
Fails when: detail is too fine to survive at 64 pixels. Ask for a bold silhouette and few parts, then view it small.

### Diagram or infographic

A diagram whose labels, numbers or connections must be right is written as SVG, Mermaid or HTML, where every label is text. Generate one only when it is an illustration of an idea: a cutaway, a stylised map, a decorative flow.
Decide: the audience, the handful of parts and their order, the layout (left to right, top to bottom, hub and spokes), the exact label words in quotes, a plain background.
Fails when: there are many small labels. Keep to six parts or fewer, keep labels to one or two words, and check each against the source.

### Texture or pattern

Decide: the material or motif, the scale of the detail, even lighting with no direction, no focal point, edge to edge.
Ask for "a seamless, tileable texture, evenly lit, with no focal object, filling the whole frame". Tiling is not guaranteed: test by repeating the result 2 × 2 and looking at the seams, and prefer textures used once at large size, where seams never show.

### Social card (Open Graph, post image)

Decide: the platform size ([delivery.md](delivery.md#sizes)), the art, and the zone kept empty for the title. Generate the art without text at 16:9 or 3:2, with the subject inside the middle 80% and one calm area for the headline; crop to the exact size and set the title in code or in an SVG overlay.
Fails when: the headline is baked into the image, then misspelt or cropped by the platform.

### Background (page hero, section backdrop)

Decide: low contrast and low detail where text will sit, the palette of the page, a soft finish with fine grain to hide banding.
Ask for "a calm abstract background" with named shapes and colours, and say which area must stay quiet. Check the text contrast on top of it after delivery.

### Invented character or mascot

Decide: species or type, proportions, two or three defining features, clothing, the medium, a neutral pose on a plain background. Write that description once and reuse it word for word.
An invented person is described as a kind of person, never as a named real one, and never to resemble someone the user knows.

### Interface mock-up

A picture of an interface that exists is a screenshot. Generate one only as a concept, and say that it is a concept.
Decide: the device frame or none, the screen's purpose, the main regions in order, real short labels in quotes. Describe it as a product that exists, without concept-art words.
