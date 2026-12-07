# The project style file

A project's image direction is written down once, in `IMAGE-STYLE.md` at the project root, so that every later image matches without the question being asked again. It is committed with the code and read before any image is made.

## Finding it

Look, in this order, and use the first found:

1. `IMAGE-STYLE.md` at the project root, or under `docs/` or `design/`.
2. A section titled Imagery, Images or Illustration in the project's `DESIGN.md`, brand guide or design-system docs. Treat that section as the style file and keep writing to it there.
3. Nothing. Then the first user-facing image of the project is the moment to create one.

## Creating it

Copy `assets/IMAGE-STYLE.template.md` from this skill's folder to `IMAGE-STYLE.md` and fill it from what the project already says about itself, in this order of authority:

1. What the user said in this conversation.
2. The project's design documents and tokens: palette, type, tone, any written do and don't.
3. The images already in the project: what medium, palette and composition they share.
4. The style chosen from [styles.md](styles.md), when the first three leave it open.

Fill every part with something concrete. The file is good when another agent, given only this file and a subject, would produce an image that sits beside the existing ones without standing out.

## What it holds

| Part | What to write | Why it matters |
| --- | --- | --- |
| **Direction** | One sentence naming a specific world: "Two-ink risograph prints, like a small press's event posters". | A specific reference fixes many choices at once and carries its own exclusions. |
| **Medium** | The physical medium or camera approach. | The largest single lever on the look. |
| **Colour** | Each colour as `Name (#hex) for role`, and how colour is laid: flat fills, washes, dots, light on surfaces. | Palette alone gives generic results; how it is laid is the style. |
| **Line** | None, or the kind and weight. | |
| **Light** | Source, direction, hardness; "flat" for print styles. | |
| **Composition** | Sparse or dense, centred or off-centre, where empty space usually sits, the usual viewpoint. | Keeps a set of pages feeling like one site. |
| **Motifs** | Recurring subjects or objects, and the world they come from. | Gives a library of subjects to draw on. |
| **Finish** | Grain, paper, gloss, wear. | |
| **Text in images** | The policy: none, or which short strings are allowed and in what lettering. | Most projects want "none; text is set in code". |
| **Avoid** | Three to six things, including the model's default look for this medium. | Naming the drift stops it. |
| **Style block** | One paragraph that states all of the above as prompt text, ready to paste. | This is what actually reaches the model. |
| **Anchors** | Paths of one to three accepted images that define the look, each committed as a full-size JPEG beside its master. | Passed as references for later images, by people and sessions that do not have the masters. |
| **Formats** | Where images are used and at what size: hero 16:9, card 1:1, Open Graph 1200 × 630. | Decides the shape line of each prompt. |
| **Where files go** | The masters folder and the folder for web files. | So every agent saves to the same place. |
| **Log** | Dated one-line notes: what was accepted, what was rejected and why. | The style learns from the user's reactions. |

## Using it

1. Put the **style block**, word for word, at the top of the brief, before the first `##` section. The helper appends it to every prompt.
2. For a close match, pass the first anchor with `--ref` and name it in one line of its own under the style block, still above the first `##`: "Use `refs/<anchor file>` as the style reference: the same palette, line, texture and level of detail." The style block itself stays word for word.
3. Take each prompt's shape from **Formats**.
4. Judge each result against the style file as well as the brief: the palette, the medium and the finish must match the anchors. A good picture in the wrong style is a retake.

The style block is one source of truth. When a prompt needs something the block forbids, change the file first, with the user's agreement, and then the prompt.

## Keeping it true

- When the user accepts an image that sets or shifts the look, save a full-size JPEG of it beside the master, add that to **Anchors** and note it in the **Log**.
- When you decided alone because the user was away, log the image as "kept, not yet seen by the user". Only an image the user has accepted becomes an anchor.
- When the user rejects an image for its look, write the reason in the **Log** and move the cause into **Avoid** or the style block: "2026-12-07 rejected: too glossy; added 'matte, no reflections'."
- When the project's palette or design system changes, update **Colour** and the style block together, and mark older images that no longer match.
- Keep the file short. If a part has grown past a few lines, it is describing individual images; move those details back into the prompts.

## A filled example

```markdown
# Image style

**Direction.** Two-ink risograph prints, like the event posters of a small independent press.

**Medium.** Risograph print on cream uncoated paper.
**Colour.** Coral (#FF6B4A) for the subject and light; Deep navy (#1F2A6B) for night, sea and shadow; Cream (#F6ECD9) is the paper. A third dark tone appears only where the two inks overlap. Flat fills and coarse halftone dots, never gradients.
**Line.** None. Shapes meet edge to edge.
**Light.** Flat. Light is shown as a coral shape, not as shading.
**Composition.** One subject, small, in a lower third; the opposite upper area open. A wide plain paper border on all four sides.
**Motifs.** The coast at night: lighthouses, boats, observatories, moons, weather.
**Finish.** Visible paper grain, slight misregistration between the inks.
**Text in images.** None. Titles are set in HTML.
**Avoid.** Gradients, outlines, a third ink colour, photographic texture, people, signatures.

## Style block

A two-colour risograph print in fluorescent coral and deep navy ink on cream uncoated paper, with a third darker tone only where the two inks overlap. Flat shapes with no outlines, coarse halftone dots in the sky and the water, visible paper grain, slight misregistration between the two inks, and a wide band of plain cream paper framing the picture on all four sides. Only these three tones: no gradients, no photographic texture, no text, no signature, no watermark.

## Anchors

- `design/images/riso-lighthouse.jpg`

## Formats

- Blog header: tall portrait 4:5, cropped to 3:2 on the index page; keep the subject in the lower half.
- Open Graph: 1200 × 630, cropped from a 16:9 master.

## Where files go

- Masters and their `.prompt.json` sidecars: `design/images/`
- Web files: `public/images/`

## Log

- 2026-12-07 accepted `riso-lighthouse.png` as the anchor.
- 2026-12-07 rejected a take with a starry gradient sky: too smooth; "no gradients" added to the block.
```
