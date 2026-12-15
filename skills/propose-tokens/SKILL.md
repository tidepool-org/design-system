---
name: propose-tokens
description: Turn variable changes a designer made on a branch of the Figma library into a pull request that changes the token files. Reads the branch, shows the designer a plain-language plan of each change and what it affects, and only after approval updates tokens/, runs the tests, commits to a new branch and opens the pull request. Use when a designer has changed colours, spacing, radii or type scales in Figma and wants the change in code.
---

# Propose token changes from Figma

A designer has changed variables on a branch of the Figma library. This skill turns that branch into a pull request against this repo, so the change goes through review and reaches code, and from code the library.

The person running it is usually a designer, not an engineer. Talk to them in plain language. Everything you show them, plan and report alike, has no code, no JSON, no file paths and no node ids.

> Prerequisites: the Figma MCP server is connected and signed in (`whoami`), the `figma-use` skill is loaded before any `use_figma` call, and `gh auth status` shows a signed-in GitHub account. If Figma is not connected, ask the person to sign in through `/mcp`.

## Rules

- **Read Figma, never write to it.** This skill only reads the branch. Never call anything that changes a Figma file.
- **Nothing in git before approval.** Do not create a branch, commit or push until the person has approved the plan.
- **Never push to `main`.** Push only the new branch this skill creates.
- **Never merge.** Do not merge the Figma branch or the pull request. People do both, together, after review.
- **No code or JSON in the plan.** Show values and names, in sentences and tables.
- **Only the token files change.** The pull request contains changes to `tokens/*.tokens.json` and nothing else.
- Never write the Figma branch's key, or any Figma token, into a file in this repo; it is public.

## 1. Check the repo

Run these and check each answer:

```sh
git rev-parse --abbrev-ref HEAD                          # main
git status --porcelain                                   # nothing
git rev-parse HEAD; git ls-remote origin refs/heads/main # the same commit twice
```

If any answer is different, stop and tell the person what to do in Terminal, in the repo folder:

- Not on `main`, or behind it: `git switch main`, then `git pull`, then `yarn install`. Then start this skill again.
- Changes in the folder: list the changed files in plain words, and ask them to check with an engineer before going on. Do not discard anything.

## 2. Read the branch

Ask for the link to the Figma branch that holds the change. The branch key is in the link after `/branch/`; use it as the file key. If the link has no `/branch/`, ask whether they meant to change the published library directly. This skill reads a branch, so ask them to create one and make the change there.

Run this script on the branch with `use_figma`. It only reads. Save what it returns, without the wrapper the tool adds, as `variables.json` in a temporary folder outside the repo.

```js
// Read-only. Returns the library's variables as DTCG trees, one per collection, for
// scripts/figma-to-tokens.js.
const TYPES = { COLOR: 'color', FLOAT: 'number', STRING: 'string', BOOLEAN: 'boolean' };
const collections = await figma.variables.getLocalVariableCollectionsAsync();
const variables = await figma.variables.getLocalVariablesAsync();
const byId = Object.fromEntries(variables.map(v => [v.id, v]));
const collectionOf = Object.fromEntries(collections.map(c => [c.id, c]));
const channel = x => Math.round(x * 255);
const hex = c => '#' + [c.r, c.g, c.b, ...(c.a < 1 ? [c.a] : [])]
  .map(x => channel(x).toString(16).padStart(2, '0')).join('').toUpperCase();
const out = {};
for (const v of variables) {
  const collection = collectionOf[v.variableCollectionId];
  const raw = v.valuesByMode[collection.defaultModeId];
  const $value = raw && raw.type === 'VARIABLE_ALIAS'
    ? `{${byId[raw.id] ? byId[raw.id].name.split('/').join('.') : `missing:${raw.id}`}}`
    : (v.resolvedType === 'COLOR' ? hex(raw) : raw);
  let node = (out[collection.name] = out[collection.name] || {});
  for (const key of v.name.split('/')) node = (node[key] = node[key] || {});
  Object.assign(node, { $type: TYPES[v.resolvedType], $value });
}
return out;
```

## 3. Plan

```sh
yarn figma:to-tokens <temporary folder>/variables.json --dry-run
```

It prints a report: `changed`, `added`, `missing` and `rejected`. Nothing is written.

**If anything is rejected, stop here.** Explain each rejection in plain words, naming the variable as it appears in Figma, and what to do in Figma to fix it. A name must be letters and digits, with `/` between the parts. A variable keeps its type. An alias must point at a variable in this library. A new variable goes into an existing group; a new group is an engineer's change. Ask them to fix the branch and run the skill again.

**If nothing changed**, say so and stop.

Otherwise, work out which components each change affects. A token's theme name is its path (`text.link`). Tokens in `system`, `bgChart`, `primary`, `secondary`, `neutrals` and `extended` are flattened into the theme's colours, so search for their last part (`indigo30`). For the changed token and each of its `dependents`, search `src/` for the theme name. A hit in `src/components/<Name>/` is that component. A hit in `src/theme/base/<file>.js` is every component whose entry in `figma/registry.json` lists that file under `themeFiles`.

Show the plan:

- A table with one row per change: the name as it appears in Figma, the value now, the new value, and the components it affects. Name the tokens that follow it ("text links and the info banner's icon follow this colour").
- New variables, with their values.
- Variables that are in the repo but not on the branch. This run deletes nothing; ask whether that was intended, and note it for the engineer if so.

Then ask:

1. Whether to go ahead.
2. For a Jira ticket for the change, if there is one. It is optional.
3. For one sentence on why the change is being made, for the reviewer.

Wait for approval. If they want something different, they change the branch in Figma and run the skill again; do not edit the token files by hand.

## 4. Open the pull request

Only after approval:

1. Update the token files:

   ```sh
   yarn figma:to-tokens <temporary folder>/variables.json
   ```

1. Run `yarn test`. If it fails, stop. Tell the person the change broke a check, in plain words, and ask them to bring in an engineer. Do not commit.
1. Check `git status --porcelain` lists only files in `tokens/`.
1. Create the branch, commit and push. With a ticket, the branch starts with it (`WEB-1234-update-link-colour`); without one, use `tokens/<short-description>`. The commit subject is imperative and under 50 characters ("Change the link colour to #6A80FF"), with no ticket ID and no attribution lines.

   ```sh
   git switch -c <branch>
   git add tokens/
   git commit -m "<subject>"
   git push -u origin <branch>
   ```

1. Open the pull request against `main`. The title is the change in plain words, prefixed `[WEB-1234] ` when there is a ticket. Write the body to a temporary file outside the repo:

   - the person's sentence on why;
   - the change table from the plan (name, old value, new value, components affected), and any new or missing variables;
   - the Figma branch's link, and the note that the branch and this pull request merge together;
   - "Storybook preview: CI comments its link on this pull request once the build finishes."

   ```sh
   gh pr create --base main --title "<title>" --body-file <temporary folder>/body.md
   ```

## 5. Hand over

Give the person the pull request's link and tell them what happens next:

1. CI checks the change and comments a link to a Storybook preview on the pull request. Open it and check the components look right.
1. An engineer reviews the pull request.
1. The Figma branch and the pull request merge together: once the pull request is approved, merge the Figma branch and publish the library, and the engineer merges the pull request. If review changes the values, change the Figma branch to match before either merges.
1. After the merge, an engineer releases the package and checks that the library and the tokens agree.
