# react-crud-mui

[Storybook](https://sercangurbuz.github.io/react-crud-mui) | [Demo - StackBlitz](https://stackblitz.com/edit/react-crud-mui?file=README.md)


A React component library for building CRUD interfaces with Material UI.

It includes list and detail pages, tables, forms, validation, dialogs, side panels,
filters, date and number inputs, paging controls, notifications, theming, icons,
and internationalization support.

## Requirements

- Node.js 20 or newer
- React 18
- React DOM 18

## Installation

```bash
npm install react-crud-mui
```

## Usage

Wrap the application in `CrudMuiProvider`. It configures the MUI theme, date
picker adapter, hotkeys, validation, and internationalization providers used by
the library.

```tsx
import { CrudMuiProvider } from 'react-crud-mui';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <CrudMuiProvider>
    <App />
  </CrudMuiProvider>,
);
```

Import components and hooks from the package entry point:

```tsx
import {
  ListPage,
  DetailPage,
  Table,
  FormProvider,
  useListPage,
} from 'react-crud-mui';
```

## ListPage and DetailPage pseudo usage

Use `ListPage` for server or client-side collection views. Supply the records,
total count, columns, filters, and data-loading callback:

```tsx
<ListPage<User, UserFilter>
  title="Users"
  columns={userColumns}
  data={users}
  dataCount={totalUsers}
  filterContent={<UserFilters />}
  onNeedData={(filter, meta) => {
    // Call the application API, then update `users` and `totalUsers`.
  }}
  onExcelExport={exportUsers}
/>
```

Use `DetailPage` for create, copy, fetch/edit, and view workflows. Add a Zod
schema and render package form fields inside the page:

```tsx
<DetailPage<User>
  title="User"
  reason="create" // create | fetch | copy | view
  schema={userSchema}
  defaultValues={{ name: '', email: '' }}
  data={selectedUser}
  onSave={saveUser}
  onDelete={deleteUser}
>
  <Field.Input name="name" label="Name" />
  <Field.Input name="email" label="Email" />
</DetailPage>
```

The list and detail pages can be combined. `onDetailPage` opens a detail form
for list commands and row actions:

```tsx
<ListPage<User, UserFilter>
  title="Users"
  columns={userColumns}
  data={users}
  dataCount={totalUsers}
  enableCreateItem
  actionProps={{ enableActionCommands: true }}
  onNeedData={fetchUsers}
  onDetailPage={(props) => (
    <DetailPage.Modal
      {...props}
      title="User"
      schema={userSchema}
      onSave={saveUser}
      onDelete={deleteUser}
    >
      <Field.Input name="name" label="Name" />
      <Field.Input name="email" label="Email" />
    </DetailPage.Modal>
  )}
/>
```

## Main components

- **CRUD pages:** `ListPage`, `DetailPage`, `EditableList`
- **Layouts:** `Page`, `Panel`, `Modal`, `SidePanel`
- **Forms:** `FormProvider`, `Field`, form controls, validation alerts
- **Data display:** `Table`, `ActionTable`, `Tag`, labels and formatters
- **Inputs:** search, phone, masked, money, number, date, and date range inputs
- **Selection:** `ComboBox`, `Select`, `PanelSelect`, `SwitcherAutoComplete`
- **Commands:** `ActionCommands`, `DropdownButton`, `MoreButton`
- **Theming:** `CrudMuiProvider`, `ThemeProvider`, theme options and color exports
- **Internationalization:** `i18nInstance`, `useTranslation`, and translation hooks

### Masked fields

`Field.MaskedInput` uses IMask patterns, where `0` represents a digit. For
example, `<Field.MaskedInput name="code" mask="00-00" lazy />` stores the
masked value in the form by default. `storeValue="unmasked"` stores IMask's
unmasked value; `storeValue="stripped"` removes all characters except ASCII
letters, digits, and `+` from the masked value. The schema must validate the
selected form value, not necessarily the displayed value. Its `onChange`
receives `(maskedValue, unmaskedValue)` regardless of `storeValue`.
Unfilled positions are shown on focus by default; `lazy` hides them. `maskRepeat`
can repeat a single-character mask. Masks and event-based callbacks from the
previous `react-input-mask` implementation need to be updated to IMask syntax
and this callback signature. Use `lazy` and `placeholderChar` instead of
`maskPlaceholder`; `maskInputProps` is no longer supported.

## Development

Install dependencies and start the Vite development server:

```bash
npm ci
npm run dev
```

Start the component documentation and examples:

```bash
npm run storybook
```

Storybook is available at `http://localhost:6006`.

## Validation and build

Run the complete validation suite:

```bash
npm run compile
```

This runs TypeScript compilation, component ESLint checks, and Vitest tests.

Individual commands are also available:

```bash
npm run compile:ts
npm run compile:lint
npm run compile:test
```

Build the library:

```bash
npm run build
```

Build the Storybook documentation:

```bash
npm run build-storybook
```

The library is emitted to `dist/` as `dist/coreui.js` with generated type
declarations.

## Live demos

- [Storybook](https://sercangurbuz.github.io/react-crud-mui)
- [react-crud-mui demo - StackBlitz](https://stackblitz.com/edit/react-crud-mui?file=README.md)
