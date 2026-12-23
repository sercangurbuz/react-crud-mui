# react-crud-mui — Copilot Instructions

**Package:** `react-crud-mui`

Use public exports from `src/index.ts`. In application code, prefer named imports:
`import { ComponentName } from 'react-crud-mui'`.

## Core Rules

- Prefer `ListPage` for server/client lists, filtering, paging, sorting, export, and CRUD integration.
- Prefer `DetailPage` for create, edit, copy, and view workflows.
- Prefer `Field.*` controls inside a React Hook Form provider.
- Use `ActionTable` or `ListPage.actionProps` for row actions; do not add a manual action column.
- Use `EditableList` for editable arrays bound through `useFieldArray`.
- Use MUI components and package exports for layout and styling; avoid raw `<table>`, `<input>`, `<form>`, or `<select>` when a package control exists.
- Keep data transport in application code. This package does not export app-data hooks such as `useAppQuery` or `useAppMutation`.
- Use Zod schemas with the package's `useForm` or pass `schema` directly to `DetailPage`/`ListPage`.

## Component Priority

1. `ListPage` - filtered, paged, sortable data lists
2. `DetailPage` - create/edit/copy/view forms
3. `EditableList` - arrays of form rows
4. `Field.*` - form controls
5. `ActionTable` - row actions without a page wrapper
6. `Table` - standalone data table
7. `Page`, `Modal`, `Panel`, `FlexBox`, and other presentation components

## Public API Expectations

- Named exports are defined in `src/index.ts`.
- `Field` is a namespace-style component with sub-controls such as `Field.Input`, `Field.Select`, and `Field.DatePicker`.
- `DetailPage` supports `.Modal`, `.Drawer`, `.Popover`, `.Route`, `.RouteModal`, and `.Steps`.
- `ListPage` supports `.Modal`, `.Route`, and `.Selection`.
- Tables use TanStack Table column definitions and expose MUI pagination/table props.
- CRUD data is supplied with `data`, `dataCount`, `onNeedData`, `onSave`, `onDelete`, and related callbacks; this package does not provide an HTTP client abstraction.

Detailed usage patterns:
- `.github/instructions/list-page.instructions.md`
- `.github/instructions/detail-page.instructions.md`
- `.github/instructions/field-components.instructions.md`
- `.github/instructions/tables-and-lists.instructions.md`
- `.github/instructions/data-fetching.instructions.md`
