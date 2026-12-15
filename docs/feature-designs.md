# Feature designs in Figma

How the design of a feature is kept in Figma and tied to its Jira ticket. The [`check-feature-file`](../skills/check-feature-file/SKILL.md) skill reads a feature file and reports where it differs from this page. The report is information for the people working on the feature. Nothing has to pass it. When a feature's design starts in code, the [`design-from-code`](../skills/design-from-code/SKILL.md) skill builds its screens in the feature file this way.

**Everything here is a draft.** It is written down from what the design team already does or has said, and the design team confirms or changes it at the design system presentation. Each item names its source. The proposals at the end have no source yet in what the designers do: they come from the pilot that built the Merge Workspaces designs from code, and are for the design team to decide.

The two files the sources point at:

- **The designers' file:** "Merge Workspaces - Design Review", the design team's file for the Merge Workspaces feature.
- **The pilot file:** "Merge Workspaces - Final Designs", built from the stories in this repo with the design system library, and reviewed by the design team in December 2026.

## Conventions (drafts)

### 1. One file per feature

Each feature has its own Figma file, in the Tidepool.org workspace with the design team's other files.

*Source: the designers' file holds one feature, Merge Workspaces. The design team's earlier library files are in Tidepool.org.*

### 2. A ticket's page carries its key

The page that holds a ticket's designs is named with the ticket's key, after the `⮑` marker the designers use: `⮑  WEB-4781`. A section that stands for a ticket of its own carries that ticket's key too.

*Source: the designers' file, page `⮑  WEB-4781`.*

### 3. The ticket links to the design

The ticket's Design field, filled through Figma for Jira, links to the page or section that holds its designs.

*Source: on 2026-11-26, WEB-4781's Design field linked the designers' file.*

### 4. Designs at both widths

Screens are shown at 1440 and at 375 wide, with the width in the name.

*Source: the designers' file names each screen with its width (`2b-merge-dialog-create-site-1440`, `4-merge-dialog-375`).*

### 5. Review notes beside the screens

Notes from a design review sit in their own section beside the screens they are about, with arrows or links to the screen each note concerns.

*Source: the designers' file keeps its review notes as stickies with arrows in a "Design Review" section beside the screens. The pilot file follows it with a "Changes since review" section.*

### 6. Dialog content is not boxed without a reason

Content inside a dialog is not put in a bordered panel unless there is a reason to, such as two choices shown side by side. Matching panels elsewhere in the same dialog can be that reason: within one dialog, boxes are styled alike.

*Source: a designer's comment on the pilot file's Final page, 2026-12-07: "In general, we usually don't box in content in our modals unless it makes sense. For the sake of this tool, and consistency - I'm okay with this direction." The comment accepted a bordered panel in the merge dialog's third step because its first two steps already had one. And a designer's comment on the designers' file, 2026-11-12: "lets also use same styling as boxes from above."*

## Proposals from the pilot (no designer source yet)

The pilot file worked this way. The design team has not yet said whether it should be the convention.

### P1. Screens built from the library

Screens are built from instances of the design system library ("Tidepool Web - DESIGN SYSTEM"), with the library added to the file. They are not pasted screenshots, detached copies, or plain layers drawn to look like a library component. Instances are kept up to date with the published library: accept the library update in Figma, or have an engineer swap the instances by script.

*Why: a screen built from the library stays in step with the code, shows the real component in Dev Mode with its code, and updates when the library does. A screenshot does none of these. The designers' review section is made of pasted screenshots.*

### P2. One section per width, frames named after the stories

Within a ticket's page, each width has its own section, named "1440" and "375". A screen that matches a Storybook story is named after the story (`Empty`, `ConfirmChecked`), so an engineer can open the same state in Storybook.

*Why: the pilot's page `⮑  WEB-4781 [Final]` was laid out this way, and the names tie each frame to the code that renders it.*

### P3. "Ready for dev"

A ticket's section is marked "Ready for dev" in Figma when it is.

*Why: Dev Mode lists sections marked this way, so engineers can find what is ready to build.*

### P4. Content fits its frame

No content runs into a frame's padding or is cut off by it. This happens when a frame or a component slot is set to a fixed height and its content later grows, for example when an error message is added under a field.

*Why: the pilot's builds hit this when content changed inside fixed-height slots.*
