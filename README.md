# @tidepool/design-system

Tidepool's web design system: the [theme-ui](https://theme-ui.com) theme and the React components behind [Tidepool Web](https://github.com/tidepool-org/blip).

## Install

```sh
yarn add @tidepool/design-system
```

The package expects the consuming app to provide React, theme-ui, Emotion, Material-UI v4, i18next and react-i18next; see `peerDependencies` in `package.json` for the versions.

## Use

Components come from the package root, the theme from its own entry point:

```js
import { ThemeUIProvider } from 'theme-ui';
import { Button } from '@tidepool/design-system';
import baseTheme from '@tidepool/design-system/theme';

const App = () => (
  <ThemeUIProvider theme={baseTheme}>
    <Button variant="primary">Save</Button>
  </ThemeUIProvider>
);
```

The package ships CommonJS compiled with Babel; the consuming app bundles it. What the app has to provide:

- **A CSS loader.** The date pickers import `react-dates/lib/css/_datepicker.css`. In Jest, map `\.css$` to an empty module, as this repo's `jest.config.js` does.
- **Translations.** Components read their built-in labels ("Back", "Next", "There are no results to show.") through react-i18next. Initialise i18next with `initReactI18next` and the labels are translated; without it they render in English.
- **Fonts.** The theme names the Basis font family, but the package's code loads no font; the app declares its own `@font-face` rules, as `.storybook/fonts.css` does here.

## Develop

Node 24.15.0 and Yarn 3.6.4.

```sh
yarn install
yarn build             # compile src/ to dist/
yarn lint
yarn test
yarn storybook         # Storybook on http://localhost:6006
yarn build-storybook   # static Storybook in storybook-static/
```

Each component's stories sit beside it, in `src/components/<Name>/<Name>.stories.js`. Stories take their variants as `args`, so every state can be opened by URL.

## Change a token

The theme's colours, spacing, radii, type and shadows are design tokens, JSON files in `tokens/`; [`tokens/README.md`](tokens/README.md) describes their format and names. The theme is built from them, so a token change is a change to a JSON file. A designer who changed variables on a branch of the Figma library runs the [`propose-tokens`](skills/propose-tokens/SKILL.md) skill, which makes the change below and opens the pull request; by hand:

1. Edit the value in `tokens/primitives.tokens.json` or `tokens/semantic.tokens.json`.
1. Run `yarn test`. It fails if a reference points at a token that does not exist, or if the assembled theme is missing a value a component reads.
1. Open a pull request.
1. Once it merges, bring the Figma library up to date. `yarn figma:definitions` prints the variables, text styles and effect styles the library should hold.

The colour primitives are also exported on their own, for code that does not use the theme: `require('@tidepool/design-system/tokens')` gives `system`, `bgChart` and their merge as the default export.

## Keep the Figma library in step

The Figma library, named in `figma/library.json`, follows this repo; it is never the source. `figma/registry.json` records, for each component, its component set in the library and the version of the source that set was built from.

```sh
yarn figma:status   # each component: current, stale, not in Figma, removed in code or excluded
yarn figma:check    # the same, and fails unless every component is current
```

A component is stale when its code, its stories or the theme variant files it lists have changed since its set was built. Token changes do not make a component stale: they reach Figma as variables, which `yarn figma:definitions --verify` checks.

CI reports the same states and never fails on them. A pull request's job summary names the components it changes whose sets will need a sync; each merge to `main` lists every component whose set is behind.

Figma has no unattended way to write, so a person brings the library up to date. Anyone with edit access to the library can do it, designers included, by running the [`sync-figma`](skills/sync-figma/SKILL.md) skill in a coding agent that has the Figma MCP server connected:

1. The skill reads the stories and the library, and shows a plan in plain language.
1. On approval it writes to a branch of the library, binds every value it can to the library's variables and styles, and compares each variant with its story.
1. It stamps `figma/registry.json` for the components that passed.
1. A designer reviews and merges the branch, and the library is published.
1. The stamped registry is merged here through a pull request.

### Code Connect

Each component set links to its code through a Code Connect template beside the component, `<Name>.figma.js` (theme-only sets keep theirs in `src/theme/`). Figma's Dev Mode shows the snippet the template builds from the selected instance's properties. The templates are not part of the package build.

CI parses the templates on every pull request, checks them against the library on pull requests from this repository, and publishes them from `main`. The checks and the publish use a Figma access token, held in the `FIGMA_ACCESS_TOKEN` repository secret, with the Code Connect write and file content read scopes (on Figma's token screen, "Write and change component code" and "Read the contents of and render images from files"). A personal access token lasts at most 90 days, so replace the secret before it expires; a plan access token, created by a Figma admin on the Figma CLI tab of the developer hub, lasts up to a year and outlives its creator's account.

```sh
yarn figma connect parse                                  # what CI parses, without a token
FIGMA_ACCESS_TOKEN=… yarn figma connect publish --dry-run # what CI checks against the library
```

When a set gains, renames or drops a property, update its template in the same pull request.

## Claude Code skills

The repo is a Claude Code plugin: the skills in `skills/` install from it, in this repo or any other, such as blip.

```text
/plugin marketplace add tidepool-org/design-system
/plugin install design-system@tidepool-design-system
```

The skills use Figma's own plugin, `figma@claude-plugins-official`, for their Figma access. [`docs/designers.md`](docs/designers.md) sets a designer up from nothing to a running Storybook and describes each skill. [`docs/feature-designs.md`](docs/feature-designs.md) drafts how a feature's designs are kept in Figma.

## Storybook

Every pull request is linted, tested and built by GitHub Actions, and its Storybook is published as a preview; the workflow comments the preview's URL on the pull request and removes the preview when the pull request closes. The default branch's Storybook is published at the repository's GitHub Pages URL.

## Releases

Releases are published to npm by hand, by a member of the `@tidepool` npm organization.

1. On the approved pull request's branch, set the new version in `package.json` and commit it.
1. Merge the pull request once its checks pass.
1. On the updated default branch, check `npm whoami`, then run `npm publish`. `prepublishOnly` installs, lints, tests and builds first.
1. Tag the release (`git tag v<version>`) and push the tag.
1. Bump the pin in each app that uses the package.

To let an app try a branch before it merges, publish a prerelease from that branch: set the version to `<next version>-<branch name>.<n>` (for example `0.2.0-new-tabs.1`), commit it, and run `npm publish --tag prerelease` so that `latest` stays on the last release. The app pins that exact version while its own pull request is open.

## Where the code came from

The theme was copied from [blip](https://github.com/tidepool-org/blip) at commit `bcb4a3571` (`app/themes`), and its colour primitives from [viz](https://github.com/tidepool-org/viz) at `v1.61.0`, commit `1c4170f12` (`src/colors.js`). Their values now live in `tokens/`.

## License

[BSD-2-Clause](LICENSE)
