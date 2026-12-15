---
name: design-from-code
description: Build a feature's screens in its Figma feature file from the app's Storybook stories, using instances of the design system library, so the design team can review what engineering built. Run by an engineer from an app repo such as blip. Measures each story, plans, builds on approval, cross-checks one capture per layout, compares every frame with its story and runs check-feature-file. Never detaches, never draws a stand-in for a missing component, never writes to Jira.
---

# Build a feature's designs from its stories

An engineer runs this from the app's repo after building a feature, when the design work started in code. It puts each screen state into the feature's Figma file, built from the design system library, so the design team can review it there. The frames follow [Feature designs in Figma](../../docs/feature-designs.md).

This is the method from the pilot that built the Merge Workspaces designs from code. Where it differs from what the pilot did, "Why it works this way" at the end gives the pilot finding behind the difference.

> Prerequisites: the Figma MCP server is connected and signed in (`whoami`); load the `figma-use` skill before any `use_figma` call, and `figma-generate-design` with it before any write. The app's Storybook runs locally (`yarn storybook`). Every component the screens use is in the published library, "Tidepool Web - DESIGN SYSTEM", whose file key is in this repo's `figma/library.json`.

## Rules

- **Plan before writing.** Show the plan and wait for approval. Write only to the feature file, never to the library.
- **Library instances only.** Never detach an instance. Never draw a local copy of something the library lacks: list it as a gap, and build the rest.
- **Leave nothing behind.** Delete the capture and anything else temporary from the feature file before handing over. Keep story screenshots outside the repo and outside Figma.
- **People do the linking.** Never write to Jira. Adding the library to the file and sharing it are done by a person.
- Never write a Figma file key, branch key or token into a public repo.

## 1. Inputs

Ask for:

- the story ids, one per screen state;
- the feature file's link, or the link of the Tidepool.org project folder to create it in (load `figma-create-new-file` before `create_new_file`, and pass the folder's id as `projectId`);
- the ticket key, such as `WEB-4781`;
- the widths, 1440 and 375 unless the person says otherwise.

A screen state with no story gets one before anything else. Props come from `args`. State held inside the component, such as what is picked or ticked, is set by a `play` function that clicks through the way a user would.

## 2. Check the stories

Open each story in a headless browser (`iframe.html?viewMode=story&id=<story id>`) at each width, with a device scale factor of 1. Wait until the story's `play` function has finished, then for fonts and animations:

```js
// Before navigating: Storybook emits storyRendered once play has finished.
await page.evaluateOnNewDocument(() => {
  window.__done = false; let channel;
  Object.defineProperty(window, '__STORYBOOK_ADDONS_CHANNEL__', { configurable: true, get: () => channel,
    set: (c) => { channel = c; c.on('storyRendered', () => { window.__done = true; }); } });
});
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => window.__done, { timeout: 60000 });
await page.evaluate(async () => {
  await document.fonts.ready;
  await Promise.all(document.getAnimations()
    .filter(a => Number.isFinite(a.effect?.getComputedTiming().endTime)).map(a => a.finished.catch(() => {})));
});
```

Check that each story shows the state it is named for, in the app's font, with no uncaught exception, failed request or Storybook error. React development warnings are not failures. Save a screenshot of each story at each width.

## 3. Read the library

List the library's component sets with their variants and properties. In `figma/registry.json`, each component's entry names its set and its stories: use it to match each part of a screen to a set and a variant. A part with no set is a gap.

## 4. Measure

Read from each rendered story what a screenshot cannot give: computed colours, fonts and sizes, element boxes, paddings and gaps, the copy with its line breaks, and the path data of any icon. The theme's files say which token each value is. The measuring script is written for the feature's markup; it is not a shared tool.

## 5. Plan

Show, in plain language and without node ids:

- the page, named `⮑  <ticket key>`, with a section per width named "1440" and "375", and the frames in each, named after their stories;
- which library components each frame uses, and in which variant;
- what the frames will show differently from the stories, and why. Some differences are known: a spinner is a still arc; a link inside a line of text is styled text, since an instance cannot sit inside text; on phones, buttons sized by a flex ratio get set widths, which auto layout cannot express;
- the gaps, if any.

Wait for approval.

## 6. Build

Build with `use_figma`, one section or a few frames per call.

- Each frame is made of library instances set to the story's variant and properties, with the copy from the story.
- **Size everything from its content.** The container instance, such as `dialog`, and its content slots hug their content. A frame that shows a screen's full scroll length is resized to fit its instance. Never leave a fixed height on a container or a slot.
- If the library is published again while you build, instances already placed stay on the old version, and importing the component again does not move them. Swap each one to the new component with `swapComponent`, which keeps its content.

## 7. Cross-check one capture per layout

For each distinct layout, not each state, capture one story into the feature file with `generate_figma_design`, as an independent check of the measurements:

- Fetch Figma's capture script and inject it into the page at runtime, after the story's `play` function has finished, as in step 2. Nothing in the repo changes.
- The script may not return after submitting the capture. Give it a timeout, then look for the capture on the page.
- Compare a few anchor positions, such as the title, a label and a button, between the capture and the built frame. They should agree within 1px, apart from text boxes, which the capture makes a few pixels wider than the rendered text.
- The capture is plain layers in a font Figma does not have, so it is a reference only. Delete it.

## 8. Compare and check

Screenshot each frame and put it beside its story's screenshot. List every difference a designer would see: size, spacing, colour, type, alignment, line breaks, a missing state. Fix what the build got wrong and compare again. A difference that comes from a library component itself is a library fault: report it, to be fixed through `sync-figma`, and leave the instance as it is.

Then run [`check-feature-file`](../check-feature-file/SKILL.md) on the page. It should report no image screens, no detached frames, no stand-ins, no local or other-library components, nothing behind the library and no content that does not fit. Run it again after any later change to a frame.

## 9. Hand over

Give the person:

- the link to the ticket's page or section, for the ticket's Design field;
- the gaps, and the differences from the stories;
- what only they can do: add the library to the feature file (Assets, then Libraries); paste the link into the ticket's Design field; mark the section "Ready for dev" when it is; share the file with the design team.

After a design review, a "Changes since review" section beside the screens holds one card per review outcome, each linking to the frames where it shows.

## Why it works this way

The pilot's method, and where this skill differs from it:

- **The library is not built here.** The pilot built a library slice for its feature from the same stories. The library is now built from this repo by `sync-figma`, so a frame uses what the library has, and anything missing is a gap rather than a local copy.
- **Containers hug their content.** In the pilot, the phone-width frames' dialogs had fixed heights. When a bordered panel was later added to one section, it used up the content slot's bottom padding and sat against the action bar's divider, while the app kept the gap. The desktop frames hugged and were unaffected.
- **check-feature-file is the audit.** The pilot counted instances and looked for anything detached, pasted or drawn by hand with a script of its own. That check is now a skill, with the padding check added.
- **The font is checked before measuring.** The pilot's Storybook did not load the app's body font, so text rendered in a serif face until the story set the typography itself.
- **Console checks count failures, not warnings.** In the pilot, "no console errors" could not pass because the dialog components log React development warnings.
- **Screenshots at 1x.** Figma exports at 1x only, so the pilot's comparisons with 2x browser screenshots differed at every text edge.
- **One capture per layout.** The pilot planned a capture of every story at every width. One capture, compared at a few anchors, was enough to check the measurements, and each capture is plain layers that must be deleted.
- **The capture's script is given a timeout.** In the pilot, the script that submitted the capture never returned, though the capture had gone through.
- **Instances are swapped after a republish.** In the pilot, a library fix found at the frame comparison was published again, and the frames already built stayed on the old version until each instance was swapped by script.
- **A person adds the library.** In the pilot, the frames used the library's components from the start, but the library did not appear in the file's library list until the user added it by hand.
