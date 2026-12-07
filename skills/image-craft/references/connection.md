# The connection: driving the Codex CLI

The image model is reached through the official OpenAI Codex CLI, signed in with the user's own ChatGPT account. Codex has a built-in image generation tool; `codex exec` runs Codex once, non-interactively, and this skill uses that run to make image files. No API key is involved.

## Contents

- [The helper](#the-helper)
- [What the helper does, step by step](#what-the-helper-does-step-by-step)
- [Finding the CLI](#finding-the-cli)
- [Sign-in and the feature check](#sign-in-and-the-feature-check)
- [Time and cost](#time-and-cost)
- [Reference images](#reference-images)
- [Running it by hand, without Node](#running-it-by-hand-without-node)
- [Flags that are never used](#flags-that-are-never-used)

## The helper

`scripts/imagegen.mjs` (Node 18+, no dependencies) is the supported way in. Paths are relative to this skill's folder.

```bash
node scripts/imagegen.mjs check
node scripts/imagegen.mjs run brief.md --out <masters folder> [--ref <image>]... [--timeout <minutes>] [--keep-work]
```

`check` prints JSON: the binary it found, the CLI version, `signedIn`, `imageGeneration`, and `ready`. When `ready` is false, `problem` says what the user has to do.

`run` prints JSON when Codex has finished:

```json
{
  "saved": [{ "file": "hero.png", "width": 1672, "height": 941, "recovered": false }],
  "missing": [],
  "outDir": "/abs/path/to/masters",
  "seconds": 312,
  "timedOut": false,
  "codexExitCode": 0,
  "codexReply": "hero.png: ok"
}
```

| Exit code | Meaning | What to do |
| --- | --- | --- |
| 0 | every image in the brief was saved | review the images |
| 2 | some were saved, some are in `missing` | review what came, read `codexReply` for the reason, re-run a brief holding only the missing sections |
| 1 | nothing was saved | read `codexReply` and `logTail`, then [troubleshooting.md](troubleshooting.md) |
| 3 | the CLI is missing, signed out, or has image generation off | relay the message to the user; they fix it themself |
| 64 | the command line or the brief is malformed | fix it and run again |

Each saved image gets a sidecar beside it, `<name>.prompt.json`, holding the exact prompt, the date, the CLI version, the pixel size and the reference files used. An existing file is never overwritten: a second take of `hero.png` is saved as `hero-v2.png`.

Run it in the background (your harness's background mode for shell commands) and keep working: the call blocks for minutes. If your harness cannot wake you when a background command ends, run it in the foreground with a timeout well above the expected time: ten minutes covers a brief of six. The helper's own default timeout is 30 minutes for the whole run.

## What the helper does, step by step

1. Reads the brief: text before the first `## ` heading is shared direction and is appended to every prompt; each `## file-name.png` section is one image.
2. Finds the CLI and confirms sign-in and image generation.
3. Creates a new, empty folder in the system temp directory and refuses to continue if that folder is inside a git repository. That folder is Codex's whole world for the run (`-C`), so nothing Codex does can touch the project.
4. Sends Codex a fixed instruction: one image-tool call per section, the prompt passed word for word, no retries, no drawing with code, copy each result into the working folder under the section's name, reply with one line per file.
5. Copies the results to `--out`, writes the sidecars, deletes the working folder (kept with `--keep-work`, or when something is missing so the log can be read).
6. If Codex generated an image but could not copy it (some sandboxes block the copy out of Codex's own folder), takes the files Codex created during this run from `$CODEX_HOME/generated_images` in the order they were made and marks them `"recovered": true`. Look at a recovered image with extra care: it was matched to its prompt by order, not by name.

The one-attempt rule matters. Left alone, Codex reviews its own pictures and regenerates the ones it dislikes, which spends the user's usage limit without the calling agent seeing why. Judging and retaking is this skill's job ([review-loop.md](review-loop.md)).

## Finding the CLI

The helper looks in this order and uses the first that exists:

1. `CODEX_BIN`, if the environment sets it: the full path of the binary, or of the npm package's `codex.js`.
2. `codex` on `PATH`. This is where the npm package, Homebrew, winget and OpenAI's installer put it.
3. The installer's default folder: `~/.local/bin/codex` on macOS and Linux, `%LOCALAPPDATA%\Programs\OpenAI\Codex\bin\codex.exe` on Windows.
4. The binary bundled inside the desktop app:
   - Windows: `app\resources\codex.exe` inside the Store package, whose folder name carries the version and changes with every update. The helper asks Windows for the package location (`Get-AppxPackage`) instead of remembering a path.
   - macOS: `/Applications/ChatGPT.app/Contents/Resources/codex-cli/CodexCLI.app/Contents/MacOS/codex`, or the older `/Applications/Codex.app/Contents/Resources/codex`.

A standalone install is preferred because OpenAI documents it. The bundled binary is not a documented entry point: it worked in our tests on Windows, but users have reported it failing after app updates. While it works, it needs no mention. If it stops, the fix is a standalone install, which the user approves first because it installs software:

| Platform | Official install command |
| --- | --- |
| any, with Node | `npm install -g @openai/codex` |
| macOS, Homebrew | `brew install --cask codex` |
| macOS, Linux | `curl -fsSL https://chatgpt.com/codex/install.sh \| sh` |
| Windows | `winget install OpenAI.Codex` |

## Sign-in and the feature check

```bash
codex login status     # "Logged in using ChatGPT", exit 0, when signed in
codex features list    # the line "image_generation  stable  true" must be there
```

Sign-in belongs to the user. When the CLI is signed out, say so and give them the command: `codex login` opens their browser; `codex login --device-auth` prints a code for a machine without a browser. `check` prints the command to hand over as `loginCommand`, spelt with the full path of the binary it found, because that binary is often not on `PATH`. The agent never types, reads, copies or moves credentials, and never touches Codex's `auth.json`.

Image generation needs a paid ChatGPT plan: OpenAI's Codex documentation says it is not available on the Free plan. Signing in with an API key instead of ChatGPT switches Codex to API billing; this skill is written for the ChatGPT sign-in.

## Time and cost

- **Time.** Measured on our runs: under a minute for Codex to start, then a minute to a minute and a half per image. Runs of two and three images took between three and a half and five minutes. Plan for that, run in the background, and put every image you already know you need into one brief.
- **Cost.** Each image counts against the user's Codex usage limit, and OpenAI states that turns with image generation use the limit three to five times faster than turns without. Treat every take as spending something of the user's: decide what you need before the run, retake only for a named defect, and say in your report how many images you generated.
- **Batch size.** Up to about six images per run. For more, run several briefs one after another rather than at once: they draw on the same account.

## Reference images

Pass up to a few images with `--ref`; the helper copies them into a `refs` folder inside the working folder, and the prompt names the one it uses by file name:

```markdown
## card-two.png

Square image, 1:1. Use `refs/card-one.png` as the style reference: the same palette, line weight, paper texture and level of detail. New subject: a brass key on a ribbon.
```

In our test, two new prints made with the first accepted print as the reference came back with its inks, dot size, paper and border.

Uses: a style anchor for a set, an earlier take that needs one change ("the same image, with the lamp switched off; change nothing else"), a sketch to render. A reference showing a real person needs that person's consent before it is used at all; see the rules in `SKILL.md`.

## Running it by hand, without Node

Write a prompt file that opens with the instruction the helper sends, then the sections:

```text
You are being run non-interactively to produce image files for another agent, which will review them itself.

For each section below, the heading is a file name and the body is the prompt for that image.
- Make each image with your built-in image generation tool: exactly one tool call per section, in order. Never draw an image with code, SVG, HTML or a script, and never use an API key.
- Pass the body to the tool as its prompt, word for word. If the body asks for a transparent background, also switch on the tool's transparent background option.
- Do not retry, regenerate or improve an image. One attempt each.
- After each call, copy the file the tool produced into the current working folder under exactly the heading's name, unchanged.
- If the tool refuses a prompt or is unavailable, substitute nothing and move on.
- Do nothing else: no other files, no git, no web search, no questions.

When every section has been tried, reply with one line per section: `<file name>: ok` or `<file name>: failed: <reason>`.

## hero.png

<the prompt>
```

macOS, Linux, Git Bash:

```bash
work="$(mktemp -d)"
codex exec --sandbox workspace-write --skip-git-repo-check --ephemeral --color never \
  -C "$work" -o "$work/codex-last-message.txt" - < prompt.txt
```

PowerShell 7:

```powershell
$work = Join-Path ([IO.Path]::GetTempPath()) "image-craft-$([guid]::NewGuid())"
New-Item -ItemType Directory $work | Out-Null
Get-Content prompt.txt -Raw | & $codex exec --sandbox workspace-write --skip-git-repo-check --ephemeral --color never -C $work -o "$work\codex-last-message.txt" -
```

Windows PowerShell 5.1 re-encodes piped text and damages any prompt that is not plain ASCII; from that shell, redirect the file through `cmd`: `cmd /c "codex exec ... - < prompt.txt"`.

What each flag is for:

| Flag | Why |
| --- | --- |
| `exec` and a final `-` | run once without a terminal UI; read the prompt from standard input |
| `--sandbox workspace-write` | Codex may write only inside the working folder, which is all it needs to copy the image in |
| `--skip-git-repo-check` | the working folder is deliberately not a repository |
| `--ephemeral` | the session is not saved to disk |
| `-C <folder>` | the working folder: new, empty, outside every repository |
| `-o <file>` | Codex's final message, the per-file `ok` / `failed` lines |

The images are then in the working folder. If one is missing, look in `$CODEX_HOME/generated_images` (default `~/.codex/generated_images`), where the tool writes first. Write the sidecar yourself: prompt, date, CLI version.

## Flags that are never used

`--dangerously-bypass-approvals-and-sandbox`, `--dangerously-bypass-hook-trust`, `--trust`, and `--sandbox danger-full-access`. Each one removes a protection or grants lasting trust on the user's machine, and making a picture needs none of them. If a run seems to need one, the run is broken: stop and read [troubleshooting.md](troubleshooting.md).
