# React Component Development Assignment

This repo includes two reusable components built with **React + TypeScript + TailwindCSS**, documented in **Storybook**, with **Vitest** tests.

## Components

- **InputField** — label, helper & error text, disabled/invalid/loading states, variants (filled/outlined/ghost), sizes (sm/md/lg), optional clear button, password toggle, basic dark mode support.
- **DataTable** — tabular data, column sorting, row selection (single/multi via checkboxes), loading & empty states, accessible headers with `aria-sort` and checkbox labels.

## Quick Start

```bash
pnpm i   # or npm i / yarn
pnpm dev # start Vite dev server

pnpm storybook        # run Storybook
pnpm build-storybook  # build Storybook
pnpm test             # run unit tests
```

> Ensure Node 18+ and pnpm (or npm/yarn).

## Project Structure

```
src/
  components/
    InputField.tsx
    InputField.stories.tsx
    DataTable.tsx
    DataTable.stories.tsx
    __tests__/
      InputField.test.tsx
      DataTable.test.tsx
  App.tsx
  main.tsx
  index.css
.storybook/
  main.ts
  preview.ts
tailwind.config.js
postcss.config.js
vite.config.ts
```

## Accessibility

- `aria-invalid`, `aria-describedby` on InputField
- `aria-sort` on sortable table headers
- Labeled checkboxes for selection

## Notes

- Tailwind is manually configured (`tailwind.config.js`, `postcss.config.js`).
- The components are typed and responsive by default.
- Minimal, modern styling—customize Tailwind theme as needed.
