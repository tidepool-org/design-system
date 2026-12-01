# Design tokens

The colours, spacing, radii, type and shadows of the theme, in the [Design Tokens Community Group](https://www.designtokens.org) (DTCG) JSON format.

- `primitives.tokens.json` holds raw values: viz's colour palette (`system`, `bgChart`), the hex values the old colour palette wrote out (`primary`, `secondary`, `extended`), and the scales (`space`, `radii`, `fontSizes`, `fontWeights`, `lineHeights`, `fonts`, `shadows`).
- `semantic.tokens.json` holds the names that refer to another token, the theme's structured colours (`bg`, `border`, `brand`, `feedback`, `banner`, `stat`, `status`, `tab`, `text`), the `focus` shadow and one typography token per `text` variant.

A group can appear in both files. The old palette's `primary` group, for example, has its hex values in the primitives and its references (`purpleMedium` is `indigo30`) in the semantic file.

## Format

- Each token has a `$value`. Its `$type` is set on its group and applies to every token below it.
- A reference is written `{group.name}`, the full path of the token it points to: `{system.indigo30}`.
- Colours are CSS colour strings exactly as the theme writes them (`#627CFF`, `#1F304FB3`, `rgba(67, 90, 111, 0.47)`). Spacing, radii and font sizes are `px` dimensions (`"4px"`). Line heights are unitless numbers, font weights are numbers, and font families are CSS font stacks.
- A group whose keys are `0`, `1`, `2` and so on is a list in the theme: `space.3` is `space[3]`, `extended.blues.0` is `colors.blues[0]`.
- A shadow token holds `offsetX`, `offsetY`, `blur`, `spread` and `color`. A spread of `0px` is left out of the CSS the theme uses, so `small` is `0px 0px 1px rgba(67, 90, 111, 0.47)`. The `focus` shadow's colour is a reference, `{border.focus}`.
- A typography token holds `fontFamily`, `fontSize`, `fontWeight` and `lineHeight`, each a reference to a scale entry. The theme's `text` variants use the scale keys (`fontSize: 4`, `fontWeight: 'regular'`), not the values.

## Naming

A token's name is the key the theme uses in code, under a group named after the object that holds it.

| Group | Where it appears in the theme |
|---|---|
| `system`, `bgChart` | `colors.<name>`; these are the palette `@tidepool/viz` used to define |
| `primary`, `secondary`, `neutrals`, `extended` | `colors.<name>`; the old colour palette's groups, flattened into `colors` |
| `bg`, `border`, `brand`, `feedback`, `banner`, `stat`, `status`, `tab`, `text` | `colors.<group>.<name>`, nested as in the theme |
| `space`, `radii`, `fontSizes`, `fontWeights`, `lineHeights`, `fonts`, `shadows` | the theme scale of the same name |
| `typography` | the type of `text.<name>`, one token per variant |

The group is part of the name because some keys repeat. `white`, `black`, `gray05`, `gray10`, `gray50` and `blueGray10` are in `system` and again in `primary` or `neutrals`, with the same value. `neutrals.white` is `{system.white}`; without the group it would point at itself.

## Figma names

The Figma library's variables are generated from these files.

- Each file is a variable collection: `Primitives` and `Semantic`.
- A variable's name is the token's path with `/` in place of each `.`: `system.indigo30` is `system/indigo30`, `banner.info.action.bg` is `banner/info/action/bg`, `space.3` is `space/3`. Figma does not allow a dot in a variable name, and the rule leaves none.
- Typography tokens become text styles and shadow tokens become effect styles, named by the same rule: `typography/headline`, `shadows/focus`.
- A reference becomes a variable alias to the variable it names. A semantic token that holds a value becomes a variable with that value.

To find a Figma variable in code, swap the slashes for dots.

## The old FOUNDATIONS library

The old Tidepool Web FOUNDATIONS library kept colours as paint styles. Their names put a dot inside the key (`Primary/indigo.30`), which Figma rejects in a variable name. Read from the library on 2026-12-01.

### Paint styles

| Old paint style | Token | New variable |
|---|---|---|
| `Primary/brandPurple` | `system.purple90` | `system/purple90` |
| `Primary/indigo.50` (marked "TBD - don't use") | `system.indigo50` | `system/indigo50` |
| `Primary/indigo.30` | `system.indigo30` | `system/indigo30` |
| `Primary/indigo.00` | `system.indigo00` | `system/indigo00` |
| `Primary/blue.80` | `system.blue80` | `system/blue80` |
| `Primary/blue.60` | `system.blue60` | `system/blue60` |
| `Primary/blue.50` | `system.blue50` | `system/blue50` |
| `Primary/blue.30` | `system.blue30` | `system/blue30` |
| `Primary/blue.10` | `system.blue05` | `system/blue05`; same colour, `#E1EAF9`, under a different number |
| `Primary/blue.00` | `system.blue00` | `system/blue00` |
| `Primary/blueGray.50` | `system.blueGray50` | `system/blueGray50` |
| `Primary/blueGray.50.transparent` | `system.blueGray50T` | `system/blueGray50T`; the old style is `#192B4B` at 70%, the code `#1F304F` at 70% (`#1F304FB3`) |
| `Primary/blueGray.30` | `system.blueGray30` | `system/blueGray30` |
| `Primary/blueGray.10` | `system.blueGray10` | `system/blueGray10` |
| `Primary/gray.50` | `system.gray50` | `system/gray50` |
| `Primary/gray.30` | `system.gray30` | `system/gray30` |
| `Primary/gray.10` | `system.gray10` | `system/gray10` |
| `Primary/gray.05` | `system.gray05` | `system/gray05` |
| `Primary/gray.00` | `system.gray00` | `system/gray00` |
| `Primary/white` | `system.white` | `system/white` |
| `Feedback/red.50` | `system.red50` | `system/red50` |
| `Feedback/red.30` | `system.red30` | `system/red30` |
| `Feedback/red.05` | `system.red05` | `system/red05` |
| `Feedback/green.50` | `system.green50` | `system/green50` |
| `Feedback/green.30` | `system.green30` | `system/green30` |
| `Feedback/green.05` | `system.green05` | `system/green05` |
| `Feedback/gold.50` | `system.gold50` | `system/gold50` |
| `Feedback/gold.30` | `system.gold30` | `system/gold30` |
| `Feedback/gold.050` | `system.gold05` | `system/gold05` |
| `BG/veryLow` | `bgChart.veryLow` | `bgChart/veryLow`; `bg/veryLow` refers to it |
| `BG/low` | `bgChart.low` | `bgChart/low`; `bg/low` refers to it |
| `BG/target` | `bgChart.target` | `bgChart/target`; `bg/target` refers to it |
| `BG/high` | `bgChart.high` | `bgChart/high`; `bg/high` refers to it |
| `BG/veryHigh` | `bgChart.veryHigh` | `bgChart/veryHigh`; `bg/veryHigh` refers to it |
| `Secondary/borderFocus` | `border.focus` | `border/focus` |
| `Secondary/partnerDexcom` | `brand.dexcom` | `brand/dexcom` |

`system.black` had no paint style.

### Variables

| Old variable | Token | Note |
|---|---|---|
| `Radii/Default` (4) | `radii.default` | |
| `Radii/Large` (8) | `radii.large` | |
| `Radii/Medium` (6) | `radii.medium` | |
| `Radii/Input` (3) | `radii.input` | |
| `Radii/Full` (99) | `radii.full` | The theme's value is 999, and the token keeps it. |
| `Padding/Small` (4) | `space.1` | |
| `Padding/Default` (8) | `space.2` | |
| `Padding/Medium` (16) | `space.3` | |
| `Padding/Large` (24) | `space.4` | |
| `Padding/X-Large` (32) | `space.5` | |
| `Padding/XX-Large` (40) | none | The space scale has no 40. |
| `Screen Size/16" Macbook Pro/*` | none | Breakpoints stay in the theme's JavaScript. |

### Text and effect styles

The old library's 21 text styles (`H1` to `H4`, `Body 1`, `Body 2`, `Caption 1`, `Caption 2`, with weight and decoration variants) set Basis Grotesque Pro with line heights in pixels, mostly at medium weight. None matches a `text` variant on size, weight and line height together, so none is mapped; the variants become the text styles `typography/<variant>`.

The effect style `Modal Shadow` (0 3px 6px, `rgba(67, 90, 111, 0.30)`) is `shadows.large`, whose alpha in code is 0.301.

## Values with no token

These values were found by the first designs built from the library. None is a token yet; each needs a decision through the token proposal path, not an edit here.

Theme keys that hold a value of their own, with no primitive behind it. They are tokens in `semantic.tokens.json` that hold the value:

- `bg.anyLow`, `bg.anyHigh`, `bg.extremeHigh`
- `border.focus`, `brand.dexcom`
- the banner colours `#2A1948` (the info background, and text and action colour on the others), `#FFEEEC` and `#EBFBF0`
- `stat.border`, `stat.text`
- the status pill colours, `status.pending` and `status.declined.0`
- `tab.disabled` and `text.primaryDisabled`

Values written in component code, with no token at all:

- `MultiSelect`: the control's `#DFE2E6` border and 4px option side padding, and react-select's own defaults for the indicator and separator greys, the focus ring, the focused option's background and the menu, value and option padding.
- `Dialog`: the backdrop colour, `rgba(66, 90, 112, 0.81)`, and the actions bar's 64px minimum height.
- `Checkbox`: the 1.5em box, the 0.5em gap and the label's 0.15em top offset.
- In Tidepool Web, the 12px vertical padding of the merge confirmation's summary bar.
