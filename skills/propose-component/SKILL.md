---
name: propose-component
description: Turn a visual change a designer made to a component on a branch of the Figma library into a pull request that changes the component's code, for an engineer to review. Finds the component's code, drafts the change in its theme variant file and story, shows before and after, and opens the pull request only after approval. A new component, a structural change or anything that needs behaviour is not drafted; the skill stops and writes a hand-off for engineering instead. Use when a designer has changed a component's look in Figma and wants it in code.
---

# Propose a component change from Figma

A designer has changed a component set on a branch of the Figma library. For a visual change, this skill drafts the code change and opens a pull request that an engineer reviews. For anything else it stops and writes a hand-off that describes what the designer wants, for engineering to pick up.

The person running it is usually a designer. Talk to them in plain language: no code, no JSON, no file paths and no node ids in what you show them.

> Prerequisites: the Figma MCP server is connected and signed in (`whoami`), the `figma-use` skill is loaded before any `use_figma` call, `gh auth status` shows a signed-in GitHub account, and Storybook is running (`yarn storybook`, on http://localhost:6006).

## Rules

- **Visual changes only.** Change values and add variants in the component's theme variant file, its own styles and its story. Never change behaviour, markup, accessibility attributes or DOM ids.
- **No new components.** A component set with no code goes to engineering as a hand-off.
- **Nothing in git before approval.** Do not create a branch, commit or push until the person has approved the plan.
- **Never push to `main`, and never merge.** Push only the new branch this skill creates. People merge the Figma branch and the pull request, together, after review.
- **Read Figma, never write to it.** Do not edit the Figma branch; if it needs changing, the designer does it.
- **Use the tokens.** A colour, size or spacing that matches a token uses that token. A value that matches none stays a literal, and the plan says so; suggest `propose-tokens` if it should be a token.
- Never write the Figma branch's key, or any Figma token, into a file in this repo; it is public.

### What it refuses

Stop at step 3 and write a hand-off when the change:

- is a component set with no entry in `figma/registry.json`, or with an entry marked `excluded` (a new component, or one Figma does not mirror);
- adds, removes, moves or nests layers, so the markup would change (a new icon slot, a second line of text, a wrapper);
- adds, renames or removes a property, other than a new value for an existing variant property;
- changes how the component behaves: what happens on click, hover, focus or keyboard input, what opens or closes, what it remembers;
- changes text a user reads, an accessibility label or role, or a DOM id;
- changes a variable's value rather than the component (that is `propose-tokens`).

## 1. Check the repo

As `propose-tokens` does:

```sh
git rev-parse --abbrev-ref HEAD                          # main
git status --porcelain                                   # nothing
git rev-parse HEAD; git ls-remote origin refs/heads/main # the same commit twice
```

If any answer is different, stop and tell the person what to do in Terminal, in the repo folder. Not on `main`, or behind it: `git switch main`, then `git pull`, then `yarn install`, then start the skill again. Changes in the folder: list them in plain words and ask them to check with an engineer; do not discard anything.

## 2. Find the component and its code

Ask for the link to the Figma branch and which component they changed. The branch key is in the link after `/branch/`; use it as the file key for reads.

Find the component's entry in `figma/registry.json`, by its set name or its `figma.key`. The entry gives the component's folder (`src/components/<Name>/`), its stories and its `themeFiles`. The Code Connect template beside the component, `<Name>.figma.js`, shows which Figma property feeds which prop.

Read the set on the branch with `use_figma`, finding it by the key in the registry, and read the same set on the published library (the file key in `figma/library.json`). Compare them: variants added or removed, properties, and for each variant the fills, strokes, radii, paddings, gaps, sizes, text styles and effects, and the variable or style each is bound to. Read only; return names and values, not whole node trees.

## 3. Classify the change

List every difference you found. Each one is either:

- **Visual**: a value that changed on existing variants (colour, spacing, radius, size, type style, shadow), or a new variant made of an existing variant property's new value, drawn with the same layers. These map onto the theme variant file, the component's own styles and the story.
- **Anything in "What it refuses"**.

If any difference is in the second group, stop. Write a hand-off for engineering and tell the person you did not draft code. The hand-off says, in plain language:

- the component, and the Figma branch's link;
- what the designer changed and what they want the component to do or look like;
- which parts are visual, and which need engineering, and why;
- any question the designer should answer first.

Save it as a Markdown file in a temporary folder outside the repo, show it to the person and tell them where it is, so they can send it to an engineer or paste it into the Jira ticket. Create no branch.

## 4. Plan

Screenshot the component's current story, in each variant the change touches: open `http://localhost:6006/iframe.html?id=<story id>&viewMode=story&args=<arg>:<value>` and capture it with your browser tool. Without one, use Chrome's headless mode:

```sh
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars \
  --window-size=800,600 --screenshot=<temporary folder>/before-<variant>.png "<story url>"
```

Show the plan with those screenshots and the Figma branch's version side by side:

- each change in plain words ("the secondary button's corner radius goes from 4 to 8", "a new size, large, 48 tall");
- which token each new value uses, or that it has none;
- the other components that share the theme variant file and would change too;
- that an engineer will review the code.

Then ask whether to go ahead, for a Jira ticket for the change if there is one (optional), and for one sentence on why. Wait for approval. If they want something different, they change the Figma branch and run the skill again.

## 5. Open the pull request

Only after approval:

1. Make the change. A changed value goes where the component takes it from: its theme variant file in `src/theme/base/`, or its own `sx` styles. A new variant gets its entry in the theme variant file, its value in the story's `argTypes` options, and its value in the Code Connect template's mapping. Keep to the rules above.
1. Run `yarn lint` and `yarn test`. If either fails, stop, tell the person in plain words, and ask them to bring in an engineer. Do not commit.
1. Screenshot the story again, in the same variants, as `after-<variant>.png`. Compare each with the Figma branch's variant. If they differ in a way a designer would see, fix the code and compare again; if you cannot match it, stop and report the difference.
1. Stamp the component, so the registry records that its Figma set matches this code:

   ```sh
   node scripts/figma-registry.js stamp <Name>
   ```

1. Check `git status --porcelain` lists only the component's folder, the theme variant files in its registry entry and `figma/registry.json`.
1. Create the branch, commit and push. With a ticket, the branch starts with it (`WEB-1234-larger-secondary-button-radius`); without one, use `component/<name>-<short-description>`. The commit subject is imperative and under 50 characters, with no ticket ID and no attribution lines.

   ```sh
   git switch -c <branch>
   git add src/ figma/registry.json
   git commit -m "<subject>"
   git push -u origin <branch>
   ```

1. Open the pull request against `main`, titled with the change in plain words and prefixed `[WEB-1234] ` when there is a ticket. The body, written to a temporary file outside the repo:

   - the person's sentence on why, and the list of changes from the plan;
   - the Figma branch's link, and the note that the branch and this pull request merge together;
   - the story on the published Storybook as "before", and "Storybook preview: CI comments its link on this pull request once the build finishes" as "after";
   - "Before and after screenshots: added by the designer below."

   ```sh
   gh pr create --base main --title "<title>" --body-file <temporary folder>/body.md
   ```

## 6. Hand over

Give the person the pull request's link, the folder with the before and after screenshots, and what happens next:

1. Open the pull request in the browser, edit its description, and drag the screenshots in under "Before and after screenshots". GitHub stores them.
1. An engineer reviews the code. You review the Storybook preview that CI links on the pull request.
1. The Figma branch and the pull request merge together: once both reviews pass, merge the Figma branch and publish the library, and the engineer merges the pull request.
1. If review changes the code, the engineer stamps the component again before merging; otherwise CI reports it as out of date with Figma.
