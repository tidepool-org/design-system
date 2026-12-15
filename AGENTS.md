# AGENTS.md

## Public repository

This repository is public. Never add credentials, tokens, `.env` files, app configuration, or any real person's name, email address or health data, including in stories, fixtures and tests.

## Build/Test Commands

- **Install**: `yarn install`
- **Build**: `yarn build` (Babel compiles `src/` to `dist/`)
- **Lint**: `yarn lint`
- **Test all**: `yarn test`
- **Test single file**: `yarn test --testPathPattern="Dialog"` (matches pattern in file path)
- **Storybook**: `yarn storybook` (port 6006)
- **Build Storybook**: `yarn build-storybook`
- **Figma definitions**: `yarn figma:definitions` prints the variables, text styles and effect styles the Figma library should hold, generated from `tokens/`; `yarn figma:definitions --verify <dump.json>` compares them with a dump read from the library and exits 1 on any difference
- **Figma to tokens**: `yarn figma:to-tokens <variables.json> [--dry-run]` updates `tokens/` from a DTCG export of the library's variables and prints what changed; it exits 1 and writes nothing if any variable breaks the rules in `tokens/README.md`
- **Figma staleness**: `yarn figma:status` lists each component as current, stale, not in Figma, removed in code or excluded; `yarn figma:check` exits 1 unless every one is current

**Notes:**
- Node version: 24.15.0, Yarn version: 3.6.4
- React, theme-ui, Emotion, Material-UI v4 and i18next are peer dependencies. Never add them to `dependencies`.

## Project Structure

- `src/index.js` - The package's exports
- `src/theme/` - theme-ui theme
- `src/components/<Name>/` - One folder per component, with its story
- `src/utils/` - Small helpers the components share
- `__tests__/` - Jest tests (mirrors `src/` structure)
- `theme.js` - Entry point for `@tidepool/design-system/theme`
- `tokens/` - Design tokens in DTCG JSON, the source of the theme's colours, spacing, radii, type and shadows; `tokens/README.md` holds the format and naming rules
- `tokens.js` - Entry point for `@tidepool/design-system/tokens`: the colour primitives `system`, `bgChart` and their merge
- `scripts/` - Node scripts run from `package.json`, such as `tokens-to-figma.js`
- `figma/` - What describes the Figma side: `library.json` holds the library's file key and name, never a branch key or an access token; `registry.json` records each component's Figma component set and the source version it was built from, and only `scripts/figma-registry.js stamp` writes its `hash`, `version` and `date`
- `skills/<name>/SKILL.md` - Agent skills for this repo; `sync-figma` brings the Figma library in line with `tokens/` and with the components' stories; `propose-tokens` turns variable changes on a Figma branch into a pull request against `tokens/`, through `scripts/figma-to-tokens.js`; `propose-component` drafts a visual component change from a Figma branch as a pull request, and hands anything else to engineering; `check-feature-file` reports, read-only, where a Figma feature file differs from `docs/feature-designs.md`; `design-from-code` builds a feature's screens in its Figma file from the app's stories, with library instances
- `.claude-plugin/` - Makes the repo a Claude Code plugin and a marketplace that lists it, so the skills install with `/plugin`; `docs/designers.md` is the setup guide for the people who run them
- `.storybook/` - Storybook config: the theme decorator, fonts and body typography for every story

## Tokens

- Colours and the scale values (spacing, radii, font sizes, weights, line heights, fonts, shadows) are changed in `tokens/*.tokens.json`, never in JS. `src/theme/tokens.js` reads them into the theme.
- `yarn test` checks that every reference resolves and that the assembled theme has no missing value; it does not pin token values, so a token change needs no test change.
- A value with no token stays a literal in its component until a token is proposed for it; `tokens/README.md` lists the known ones.

## Stories

- One `<Name>.stories.js` beside each component, on Storybook 10
- Variants and states are `args` with `argTypes`, never the knobs addon
- A state a prop sets is an `arg`; a state the component keeps for itself is set in a `play` function with `@testing-library/dom` and `@testing-library/user-event`
- The theme comes from the global decorator in `.storybook/preview.js`; stories do not wrap themselves in a `ThemeProvider`

## Code Style (ESLint: airbnb, react-hooks, lodash)

### Import Ordering
Group imports in this order with blank lines between groups:
1. React imports (`react`, `react-dom`)
2. PropTypes
3. Third-party libraries (moment, react-i18next, etc.)
4. Lodash specific imports (e.g., `import get from 'lodash/get'`)
5. theme-ui (`import { Box, Flex, Text, Divider } from 'theme-ui'`)
6. Local imports (components, utilities, theme)

Example:
```javascript
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useTranslation } from 'react-i18next';
import get from 'lodash/get';
import map from 'lodash/map';
import { Box, Flex, Text } from 'theme-ui';
import Button from '../Button/Button';
```

### General Style Rules
- Use ES6: `const`/`let` (never `var`), arrow functions, destructuring
- Strings: Single quotes (enforced by ESLint)
- Semicolons: Required
- Lodash: Use specific imports (`import get from 'lodash/get'`), not full lodash
- PropTypes: Required for all component props
- Naming:
  - Components: PascalCase (`TextInput.js`)
  - Utilities: camelCase (`sortByLabel.js`)
  - Constants: UPPER_SNAKE_CASE
- React: Functional components with hooks (useState, useEffect, useCallback, useMemo)
- App state: Components take what they need as props. No redux, no router, no API calls.
- Translations: Use `react-i18next` with `useTranslation()` hook
- Translated defaults: resolve them at render (`const { emptyText = t('No results') } = props`), never in `defaultProps` or at module scope, which run at import, before the app has set up i18next

### theme-ui Patterns
- Use theme-ui components for layout: `Box`, `Flex`, `Text`, `Divider`, `Link`
- Use variant prop for styling: `variant="containers.smallBordered"`
- Use sx prop for custom styles: `sx={{ textAlign: 'center' }}`
- Common patterns:
  ```javascript
  <Box variant="containers.smallBordered" p={4} mb={3}>
    <Flex sx={{ justifyContent: 'space-between' }}>
      <Text>Content</Text>
    </Flex>
    <Divider my={3} />
  </Box>
  ```

### Hook Usage Patterns
- Extract complex logic into custom hooks
- Use `useCallback` for functions passed as props to prevent re-renders
- Use `useMemo` for expensive computations
- Follow react-hooks/exhaustive-deps rules (ESLint warnings guide you)

## Code Reuse Guidelines

- **Prefer extending existing components** over creating new ones
- Use patterns like `variant`, `sx`, or conditional props to adapt generic components for specific use cases
- Only create new components when the logic is fundamentally different, not just when parameters vary
- Example: Instead of `SpecialButton`, extend `Button` with a `variant` prop

## Git Command Restrictions

- **Only use read-only git commands** such as `git status`, `git log`, `git diff`, `git show`, `git branch -l`, `git remote -v`
- **Never run git commands that write or modify the git tree** such as `git commit`, `git push`, `git pull`, `git merge`, `git rebase`, `git checkout`, `git reset`, `git add`, `git rm`, `git stash`, `git cherry-pick`, `git revert`
- **One exception, confirmed by the maintainer on 2026-12-15:** the `propose-tokens` and `propose-component` skills may create a branch, commit, push that branch and open a pull request, after the person running them approves the plan they are shown. They never commit to or push `main`, merge, force-push or delete a branch.
