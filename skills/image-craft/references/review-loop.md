# The loop: look, judge, retake, stop

A generated image is a draft until you have looked at it. Every image that comes back is opened and judged before it is used or shown.

## Look

Open each PNG with your file-reading tool, so that you see the picture and not its file name. Then:

- Look at the whole image, then at the parts the brief was specific about.
- Read every letter of any text in it.
- For an image that will be shown small (an icon, a card thumbnail, an avatar), judge it at that size as well: detail that vanishes was never there.
- For a cutout, view it on a light and on a dark background ([delivery.md](delivery.md#cleaning-a-cutout)).
- For an image that will be cropped, picture each crop: does the subject survive at 1.91:1, at 1:1?

## Judge

Check in this order. The first group decides whether the image can be used at all.

**Blocking: retake when any of these is wrong**

| Check | Looks like |
| --- | --- |
| Text | a misspelt word, extra or invented lettering, a watermark-like scribble, a garbled label |
| Subject | the wrong object, a missing required element, an extra element that changes the meaning |
| Artefacts | a melted or doubled object, a hand with the wrong fingers, impossible geometry, a smeared face |
| Rules | a real brand's logo, a recognisable real person, anything the rules in `SKILL.md` exclude |
| Shape | the wrong orientation or a ratio that cannot be cropped to the slot |

**Fit: retake when clearly off, otherwise note it**

| Check | Looks like |
| --- | --- |
| Composition | the subject is where the headline goes; the reserved empty zone is busy; the subject touches the edge |
| Style | the medium drifted (a "print" with smooth gradients, a "photo" that looks rendered) |
| Project style | the palette, line or finish does not match the style file's anchors |
| Colour | a colour outside the named palette dominates |
| Legibility at size | detail too fine for where the image goes |

**Taste: report, do not retake on your own**

Whether a different angle would be nicer, whether the mood is quite right, whether it could be "better". These belong to the user. Mention them in your report and retake only if asked.

An added detail that the brief did not ask for and that does no harm (a moon in a night sky) is not a defect. Note it and move on.

## Retake

A retake costs minutes and some of the user's usage limit, so each one is aimed.

- **One named defect, one change.** Edit the prompt where the defect came from. Do not rewrite the prompt and do not add emphasis words.
- **Where to make the change:**

| Defect | Change |
| --- | --- |
| A required element is missing | move it earlier in the prompt and give it a place in the frame |
| An unwanted element appeared | describe the area positively ("a plain empty wall behind it") and add it to the exclusion line |
| The composition is wrong | rewrite the composition sentence as zones: what is where, and where nothing is |
| The medium drifted | name the physical process and its marks; exclude the drift by name ("no gradients", "no gloss") |
| A photograph looks artificial | add a light with a direction, wear, an off-centre frame, a real lens and film |
| Text is misspelt | repeat the exact string in quotes, shorten it, or take the text out of the image and set it in code |
| Too much detail for small sizes | ask for fewer parts and a bold silhouette |
| Colours are off | name each colour with its element; cut the palette to fewer colours |
| A set does not match | add the anchor with `--ref` and say what to take from it |

- **Keep what worked.** When most of an image is right, pass it as a reference and ask for the one change, with "change nothing else" ([prompt-craft.md](prompt-craft.md#changing-an-existing-image)).
- **Keep the failed take** beside the new one until the image is accepted. The helper never overwrites: the retake is saved as `name-v2.png` with its own sidecar.
- **Do not paint over a generated image** to fix lettering or a detail. Retake it, or move the text into code.

## Stop

Stop and deliver when the blocking checks pass and the fit checks are acceptable. Stop and report when:

- **Three rounds** have been spent on one image. A fourth rarely differs from the third.
- **The same defect survives two retakes.** The prompt is not the problem; the approach is. Change the approach: set text in code, draw the shape as SVG, simplify the scene, split it into two images, or choose another style. Say that you changed approach and why.
- **The user's usage limit is reached**, or the tool refuses the prompt ([troubleshooting.md](troubleshooting.md)).

## Report

Tell the user, briefly:

- which images were made and where the masters and web files are;
- what you assumed where the request was open (style, shape, composition);
- how many images were generated in total, including retakes;
- any flaw that remains, stated plainly ("the second jar on the shelf is slightly misshapen; visible only at full size");
- that the images are AI-generated, when they could be taken for photographs of real things.
