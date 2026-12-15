# DS — Lit Web Components Design System

[![CI](https://github.com/borbathulio/design-system/actions/workflows/ci.yml/badge.svg)](https://github.com/borbathulio/design-system/actions/workflows/ci.yml)
[![Storybook](https://img.shields.io/badge/Storybook-live-ff4785?logo=storybook&logoColor=white)](https://borbathulio.github.io/design-system/)
[![npm](https://img.shields.io/npm/v/@borbathulio/design-system)](https://www.npmjs.com/package/@borbathulio/design-system)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

An accessible, themeable design system built with **[Lit](https://lit.dev)**, **TypeScript** and native **Web Components**.
The components are standard Custom Elements, so they work in **React, Angular, Vue, Svelte or plain HTML**.

**[▶ Live Storybook](https://borbathulio.github.io/design-system/)**

| Light | Dark |
| --- | --- |
| ![Account settings example, light theme](docs/screenshots/example-light.png) | ![Account settings example, dark theme](docs/screenshots/example-dark.png) |

## Features

- **Framework-agnostic**: Custom Elements with Shadow DOM, built with Lit 3 and TypeScript.
- **Design tokens**: color, spacing, typography, radius, shadow and motion as CSS custom properties. There are primitive tokens and semantic tokens on top of them.
- **Light and dark themes**: the theme follows `prefers-color-scheme`. You can also force one with `data-theme="light" | "dark"`.
- **Accessibility first**:
  - Components are built on native elements (`<button>`, `<input>`, `<dialog>`).
  - Tabs follow the WAI-ARIA pattern: roving tabindex, arrow keys, Home and End.
  - Labels and `aria-describedby` are wired up, and errors are announced.
  - Focus rings are visible and `prefers-reduced-motion` is respected.
  - Every story passes **axe** checks in both themes.
- **Native forms**: inputs are form-associated (`ElementInternals`), so they submit with a plain `<form>` and take part in validation.
- **Documented**: Storybook with autodocs generated from a [Custom Elements Manifest](https://custom-elements-manifest.open-wc.org/), interactive controls and an a11y panel.
- **Tested**: unit tests with Vitest. CI runs type-checking, tests and builds on every push.

## Components

| Component | Tag | Highlights |
| --- | --- | --- |
| Button | `<ds-button>` | 4 variants, 3 sizes, loading state (`aria-busy`), icon slots, form submit/reset |
| Text Field | `<ds-text-field>` | Label, hint, error (`role="alert"`), required, form-associated |
| Checkbox | `<ds-checkbox>` | Checked, indeterminate, disabled, form-associated |
| Switch | `<ds-switch>` | `role="switch"` + `aria-checked`, form-associated |
| Badge | `<ds-badge>` | 5 semantic variants |
| Card | `<ds-card>` | Media, header, body and footer slots, elevated style |
| Alert | `<ds-alert>` | `role="status"` / `role="alert"` by severity, dismissible (cancelable event) |
| Dialog | `<ds-dialog>` | Native modal `<dialog>`: focus trap, Escape, backdrop click, focus restore |
| Tabs | `<ds-tabs>` + `<ds-tab-panel>` | WAI-ARIA tabs with full keyboard support |

## Installation

```bash
npm install @borbathulio/design-system
```

Not on npm yet? Install straight from GitHub (the `prepare` script builds it):

```bash
npm install github:borbathulio/design-system
```

```js
// 1. Load the design tokens once
import '@borbathulio/design-system/tokens.css';

// 2. Register all components…
import '@borbathulio/design-system';
// …or only the ones you use
import '@borbathulio/design-system/components/button.js';
```

```html
<form>
  <ds-text-field name="email" label="Email" type="email" required></ds-text-field>
  <ds-checkbox name="terms" required>I accept the terms</ds-checkbox>
  <ds-button type="submit">Create account</ds-button>
</form>
```

### Using with React

Custom elements work directly in JSX (React 19 passes properties and custom events natively):

```jsx
<ds-button variant="secondary">Cancel</ds-button>
```

## Theming

```html
<html data-theme="dark">
```

Override any token to apply your brand:

```css
:root {
  --ds-color-accent: #7c3aed;
  --ds-color-accent-hover: #6d28d9;
  --ds-radius-md: 0;
}
```

Components also expose `::part()` hooks, for example `ds-button::part(button)`.

## Development

```bash
npm install
npm run storybook       # http://localhost:6006
npm test                # unit tests (Vitest)
npm run typecheck
npm run build           # compiles to dist/ and generates custom-elements.json
```

## Project structure

```
src/
  tokens/tokens.css         # design tokens + light/dark themes
  components/
    button.ts               # component
    button.stories.ts       # Storybook stories
    button.test.ts          # unit tests
    …
  docs/                     # Introduction, token and example stories
.storybook/                 # Storybook config (theme switcher, a11y addon)
.github/workflows/          # CI, Storybook deploy to GitHub Pages, npm publish on release
```

## Releasing

1. Add an `NPM_TOKEN` secret to the repository.
2. Bump `version` in `package.json` and create a GitHub Release. The `release.yml` workflow then publishes the package to npm with provenance.

Storybook is deployed to GitHub Pages on every push to `main`. To enable it, open **Settings → Pages** and set **Source** to **GitHub Actions**.

## License

[MIT](LICENSE)
