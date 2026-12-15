# The design system, for designers

This repo holds Tidepool's web design system: the colours, type and spacing (the "tokens"), the components, and the Storybook that shows every component in every state. The Figma library follows this repo. When a design change is agreed, it reaches the library through the repo, never the other way round.

You work on it through Claude Code, an assistant that runs on your Mac. It comes with a set of skills for this repo. Each skill reads Figma and the repo, shows you a plan in plain language, and only acts once you approve it.

This guide sets you up once, then describes each skill.

## What you need first

Ask an engineer for:

- a GitHub account that is a member of the `tidepool-org` organization, with write access to `tidepool-org/design-system`;
- edit access to the Figma library, "Tidepool Web - DESIGN SYSTEM";
- a Claude account with Claude Code.

## Set up, once

Most of this happens in Terminal, the Mac app for typing commands. Open it from Spotlight (⌘ Space, then type "Terminal"). Type or paste each command exactly as shown and press Return. Wait for it to finish before typing the next one. When a command asks for your Mac password, nothing appears as you type; that is normal.

### 1. Install the tools

1. **Node.js 24.** Download and open [node-v24.15.0.pkg](https://nodejs.org/dist/v24.15.0/node-v24.15.0.pkg) and click through the installer. Use this version, not the one on the front of nodejs.org.
1. **GitHub CLI.** Download the macOS installer from [cli.github.com](https://cli.github.com) and click through it.
1. **Claude Code.** In Terminal:

   ```sh
   curl -fsSL https://claude.ai/install.sh | bash
   ```

1. **Yarn**, which comes with Node.js but has to be switched on:

   ```sh
   sudo corepack enable
   ```

Quit Terminal (⌘ Q) and open it again, so it finds what you installed.

### 2. Sign in to GitHub

```sh
gh auth login
```

Answer its questions with: GitHub.com, HTTPS, Yes (authenticate Git), Login with a web browser. It shows a code; press Return, paste the code in the browser page that opens, and approve.

### 3. Get the repo

```sh
gh repo clone tidepool-org/design-system ~/design-system
cd ~/design-system
yarn install
```

If a window asks to install the command line developer tools, click Install, wait for it to finish, and run the command again. `yarn install` takes a few minutes the first time.

### 4. Start Storybook

```sh
yarn storybook
```

When it says Storybook has started, open [http://localhost:6006](http://localhost:6006). Leave this Terminal window open while you work; closing it stops Storybook.

### 5. Start Claude Code and add the skills

Open a second Terminal window (⌘ N) and start Claude Code in the repo:

```sh
cd ~/design-system
claude
```

The first time, it asks you to sign in to your Claude account. Then type these lines into Claude Code, one at a time:

```text
/plugin install figma@claude-plugins-official
/plugin marketplace add tidepool-org/design-system
/plugin install design-system@tidepool-design-system
/reload-plugins
```

The first adds Figma's own tools; the next two add this repo's skills.

### 6. Connect Figma

1. Type `/mcp` and press Return.
1. Choose the Figma server, `plugin:figma:figma`, then Authenticate.
1. Approve the connection in the browser page that opens, then come back to Terminal.

Check it by asking Claude "Who am I in Figma?". It should answer with your Figma name and email address.

Always sign in this way. A sign-in link that Claude offers in the chat may not take effect.

## Each time you start

In a Terminal window:

```sh
cd ~/design-system
git switch main
git pull
yarn install
yarn storybook
```

Then, in a second window, `cd ~/design-system` and `claude`. Once a week, update the skills inside Claude Code:

```text
/plugin marketplace update tidepool-design-system
/reload-plugins
```

## The skills

Start a skill by asking for it by name, for example "run sync-figma", or by typing `/design-system:` and choosing from the list.

### sync-figma: bring the Figma library in line with the repo

**What it does.** After a token or component change merges here, it updates the library to match: the variables, text styles and effect styles from the tokens, and each component set from its stories. It compares what it built with the stories and reports any difference a designer would see.

**What it asks you.**

- For a branch of the library to write to. In Figma, open the library, create a branch, and paste the branch's link into the chat.
- Which components to update, when several are out of date.

**What it never does without your approval.** It writes nothing to Figma until you approve its plan. It never writes to the published library when a branch is available, and it never merges the branch or publishes the library: you do.

**After it finishes.** Review the branch in Figma, merge it and publish the library. The skill also records in the repo which components it brought up to date; an engineer opens the pull request for that.

### propose-tokens: change a colour, spacing or type scale

**What it does.** You change variables on a branch of the library. The skill reads the branch, shows you what would change in the repo, and on your approval opens a pull request with the change, so an engineer can review it and it reaches the code.

**What it asks you.**

- For the link to your Figma branch.
- To approve the plan. The plan lists each change with its old and new value and the components it affects.
- For a Jira ticket for the change, if there is one (optional), and one sentence on why you made it.

**What it never does without your approval.** It creates no branch in the repo, makes no commit and opens no pull request until you approve the plan. It never writes to Figma, never changes `main`, and never merges your Figma branch or the pull request.

**When it stops.** If a variable's name breaks the naming rule, its type changed, or it points at a variable that does not exist, the skill explains what to fix in Figma and stops without changing anything.

**After it finishes.** CI comments a link to a Storybook preview on the pull request; check the components there. An engineer reviews the pull request. Once it is approved, merge your Figma branch and publish the library; the engineer merges the pull request. If review changes a value, change your Figma branch to match before either merges.

**Without Claude Code.** Send an engineer the link to your Figma branch and a list of the variables you changed. They run the skill for you.

### propose-component: change how a component looks

**What it does.** You change a component on a branch of the library. If the change is visual (a colour, spacing, corner radius, size, type style or shadow, or a new variant drawn with the same layers), the skill drafts the code change, shows you the story before and after, and on your approval opens a pull request for an engineer to review. Anything else it hands to engineering instead.

**What it asks you.**

- For the link to your Figma branch, and which component you changed.
- To approve the plan, with the story's screenshots beside your Figma version.
- For a Jira ticket for the change, if there is one (optional), and one sentence on why you made it.

**What it never does without your approval.** It creates no branch in the repo, makes no commit and opens no pull request until you approve the plan. It never edits your Figma branch, never changes `main`, and never merges anything.

**What it hands to engineering.** A new component; adding, removing or moving layers; a new or renamed property; anything about how the component behaves, the text it shows or how screen readers announce it. For these, the skill writes a description of what you want, with your Figma link, for you to send to an engineer or paste into the Jira ticket. It changes nothing in the repo.

**After it finishes.** Drag the before and after screenshots it saved into the pull request's description. An engineer reviews the code and you review the Storybook preview CI links on the pull request. When both are happy, merge your Figma branch and publish the library; the engineer merges the pull request.

### check-feature-file: check a feature's Figma file

**What it does.** Reads a feature's Figma file and reports, page by page, where it differs from the drafts in [Feature designs in Figma](feature-designs.md): pages with no ticket key, screens that are pasted screenshots, components that are detached, from another library or behind the published library, content that does not fit its frame, and, if Claude can read Jira, tickets whose Design field does not link back to the file. The report is information for you and the engineers; nothing has to pass it.

**What it asks you.** For the link to the feature file.

**What it never does.** It only reads. It never changes the Figma file or the Jira ticket, and it never fixes what it finds: you do, in Figma.

### design-from-code: for engineers

**What it does.** When a feature's design starts in code, an engineer runs this from the app's repo. It builds each screen state from the app's stories into the feature's Figma file, from the library's components, for you to review there. It reports any component the library lacks instead of drawing one.

**What you do.** Review the frames in Figma and leave comments, as for any design review.

## What you do by hand

Some things the tools cannot do. You do them in Figma, Jira or Claude Code:

- Sign Figma in through `/mcp`, as in step 6, whenever Claude says Figma is not connected.
- Create a team's project folders in Figma, and give Claude their links.
- Create a branch of the library before a skill writes to it, and give Claude the branch's link.
- Review and merge a library branch, then publish the library.
- Drag the before and after screenshots into a component pull request's description.
- Add the library to each feature file (Assets, then Libraries).
- Paste a feature file's link into the Jira ticket's Design field.
- Share a file with the people who need it.

## When something goes wrong

- **"command not found"** after installing: quit Terminal and open it again.
- **Claude says it cannot reach Figma:** sign in again through `/mcp`.
- **The skills are missing:** type `/reload-plugins`. If they are still missing, repeat the `/plugin` lines in step 5.
- **Anything else:** copy what Claude or Terminal said and send it to an engineer.
