# When a run fails

Start from what the helper returned: its exit code, then `codexReply` (Codex's own per-file lines), then `logTail` (the last lines of Codex's output), then the kept `workFolder`, which holds the full `codex-log.txt`.

Two things hold for every case below:

- **The account is the user's.** Anything that needs a sign-in, a plan change, an install or a setting is theirs to do. Say what is needed and give the command; never work around it.
- **A failed run is not retried blindly.** Each retry spends minutes and usage. Find the cause first.

## Contents

- [The CLI is not found](#the-cli-is-not-found)
- [Signed out](#signed-out)
- [Image generation is off](#image-generation-is-off)
- [Usage limit reached](#usage-limit-reached)
- [The model is at capacity](#the-model-is-at-capacity)
- [The tool refused a prompt](#the-tool-refused-a-prompt)
- [The run timed out](#the-run-timed-out)
- [Images are missing](#images-are-missing)
- [An image is marked recovered](#an-image-is-marked-recovered)
- [The CLI stopped working after an update](#the-cli-stopped-working-after-an-update)
- [The picture has the wrong shape](#the-picture-has-the-wrong-shape)
- [Codex drew it with code](#codex-drew-it-with-code)
- [Unexpected files or a slow start](#unexpected-files-or-a-slow-start)
- [No way to generate at all](#no-way-to-generate-at-all)

## The CLI is not found

`check` exits 3 with "No Codex CLI found".

- If the user has Codex installed somewhere unusual, set `CODEX_BIN` to the binary's full path for the command.
- Otherwise the user installs it; the official commands are in [connection.md](connection.md#finding-the-cli). Installing software is their decision: propose the command and wait for a yes.

## Signed out

`check` shows `"signedIn": false`, or the log says the session is not authenticated or has expired.

Tell the user to run `codex login` themself; it opens their browser. Hand over the `loginCommand` that `check` printed: it spells out the full path when the CLI is not on `PATH`. On a machine without a browser, `codex login --device-auth` prints a code to enter on another device. Then run `check` again. The agent never types, reads or copies a password, a code or a token, and never opens, copies or edits Codex's `auth.json`.

## Image generation is off

`check` shows `"imageGeneration": false`, or Codex replies that it has no image tool.

- The feature is not available on ChatGPT's Free plan. A plan is the user's choice; say so once.
- An organisation can switch the feature off for its members. Then it is off: tell the user.
- A very old CLI may not have the feature. `codex --version`, and updating it, are the user's to approve.

## Usage limit reached

The log or `codexReply` contains "You've hit your usage limit", often with the time the limit resets.

Stop generating. Keep what was saved, report which images are still missing, and pass on the reset time from the message. Do not switch accounts, sign-in methods or tools to continue: the limit is part of the user's plan.

## The model is at capacity

The log contains "Selected model is at capacity".

This is on the service's side and usually passes. Wait several minutes, then run the missing sections once more. If it fails again, report it and stop.

## The tool refused a prompt

`codexReply` has `failed:` with a reason that mentions policy, safety or moderation, while the other images in the run were made.

1. Read the prompt for what the policy is about: a real person, a real brand's character or logo, violence, sexual content, something that looks like a real document or a news photograph.
2. If the prompt asked for such a thing, the refusal is correct. Do not rephrase it to slip through. Tell the user what was refused and offer what is allowed: an invented person, an original character, a generic unbranded object.
3. If the prompt was innocent and was misread (a "shot" of espresso, a "bloody" orange), rewrite the ambiguous words plainly and run that one section again, once.

## The run timed out

The result has `"timedOut": true`.

The default limit is 30 minutes for the whole run. Images finished before the limit are saved as usual. Run a brief holding only the missing sections, with fewer images per run or a longer `--timeout`. A run that hangs with no image at all after ten minutes points at something else: read the log.

## Images are missing

Exit code 2 (some saved) or 1 (none saved), with file names in `missing`.

1. `codexReply` usually names the reason for each file.
2. If it is empty, read `logTail` and then `codex-log.txt` in the kept `workFolder`.
3. Match the reason to a section above. If Codex ended early without a reason, run the missing sections once more.
4. Delete the kept working folder when you have what you need from it.

## An image is marked recovered

A saved image has `"recovered": true`, and its sidecar carries a note.

Codex made the image but did not copy it into the working folder, which some sandboxes block. The helper took it from Codex's own image folder and matched it to a prompt by the order of generation. Open it and confirm the picture fits the prompt it was filed under; if two were swapped, rename them together with their sidecars.

## The CLI stopped working after an update

`check` worked before and now fails, or `codex exec` exits at once with an error about a missing file or an unknown option.

- The binary bundled in the desktop app moves with every app update, and users have reported it breaking after one. The helper looks the location up each time, so a moved binary is found again; a broken one is not fixed by that. The remedy is a standalone install ([connection.md](connection.md#finding-the-cli)), which the user approves.
- If an option is reported as unknown, the CLI has changed. Run `codex exec --help`, compare it with the flags in [connection.md](connection.md#running-it-by-hand-without-node), and adjust the command to the installed version. The flags this skill uses are few and long-standing; the excluded ones stay excluded.

## The picture has the wrong shape

The image tool takes no size or ratio setting through Codex. The shape comes only from the words of the prompt.

- Put the shape in the first line of the prompt, as in [prompt-craft.md](prompt-craft.md#shape-and-size): `Wide landscape image, 16:9.`
- Exact pixel sizes are made afterwards by cropping ([delivery.md](delivery.md#making-web-files)).
- If the shape is still wrong, check that the shared direction at the top of the brief does not name another shape.

## Codex drew it with code

The file is an SVG saved as PNG, or looks like a diagram drawn by a program when a picture was asked for.

The helper's instruction forbids this; it happens in hand-written runs that leave the instruction out. Use the helper, or copy its instruction in full from [connection.md](connection.md#running-it-by-hand-without-node).

## Unexpected files or a slow start

The user's own Codex configuration travels with their sign-in: hooks, MCP servers and plugins may start with every run, add a minute, or drop their own files into the working folder. That is harmless: the helper collects only the files the brief names, and the working folder is deleted afterwards. Leave the user's configuration alone. `codex exec` does have `--ignore-user-config` for running without it; our runs did not need it, and it has not been tested with image generation.

## No way to generate at all

When the connection cannot be made in this session, say so plainly, and offer what still moves the work forward:

- the finished brief, saved in the project, ready to run when the connection is back;
- a drawn alternative where it fits the job: an SVG illustration, a CSS gradient or pattern, a diagram in code;
- a neutral placeholder of the right size, named as a placeholder.

Never present a drawn substitute as the generated image that was asked for.
