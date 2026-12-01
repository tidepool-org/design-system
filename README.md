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

The theme's colours, spacing, radii, type and shadows are design tokens, JSON files in `tokens/`; [`tokens/README.md`](tokens/README.md) describes their format and names. The theme is built from them, so a token change is a change to a JSON file:

1. Edit the value in `tokens/primitives.tokens.json` or `tokens/semantic.tokens.json`.
1. Run `yarn test`. `__tests__/theme/baseTheme.test.js` compares the whole theme with `__tests__/theme/baseTheme.fixture.json`, so it fails until the same value is changed in the fixture. That keeps every change to the theme visible in review.
1. Open a pull request.
1. Once it merges, bring the Figma library up to date. `yarn figma:definitions` prints the variables, text styles and effect styles the library should hold.

The colour primitives are also exported on their own, for code that does not use the theme: `require('@tidepool/design-system/tokens')` gives `system`, `bgChart` and their merge as the default export.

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

The theme was copied from [blip](https://github.com/tidepool-org/blip) at commit `bcb4a3571` (`app/themes`), and its colour primitives from [viz](https://github.com/tidepool-org/viz) at `v1.61.0`, commit `1c4170f12` (`src/colors.js`). Their values now live in `tokens/`. Two tests guard them: the primitives equal the colours `@tidepool/viz` exports, and the theme equals `__tests__/theme/baseTheme.fixture.json`, captured from blip at that commit.

## License

[BSD-2-Clause](LICENSE)
