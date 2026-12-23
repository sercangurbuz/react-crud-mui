---
applyTo: "**/*.tsx"
---

# ListPage — Usage Patterns

**Import:** `import { ListPage } from 'react-crud-mui'`

## Basic usage

```tsx
<ListPage<User, UserFilter>
  title="Users"
  columns={columns}
  data={users}
  dataCount={total}
  loading={loading}
  filterContent={<UserFilterForm />}
  onNeedData={(filter, meta) => {
    void fetchUsers(filter, meta).then((result) => {
      setUsers(result.data);
      setTotal(result.dataCount);
    });
  }}
  onExcelExport={fetchForExport}
/>
```

## Key rules

- `tableProps` customizes TanStack/MUI table state and props.
- `onCustomTable` replaces the table component completely.
- `onExtraCommands` adds commands beside built-in commands.
- `onCommands` replaces the command bar.
- `actionProps` defines row actions:
  `enableActionCommands`, `actionColumnProps`, `actionCommandsProps`,
  `onActionCommands`, and `onActionClick`.
- `onDetailPage` embeds `DetailPage.Modal`, `DetailPage.Drawer`, or a custom detail render.
- `onDetailPage` may be a function for all reasons or an object keyed by `create`, `fetch`, `copy`, or `view`.
- `tableMode="client"` enables local pagination/sorting; the default `"server"` keeps these operations external.

## Embedded DetailPage

```tsx
<ListPage
  enableCreateItem
  actionProps={{ enableActionCommands: true }}
  onDetailPage={(props) => (
    <DetailPage.Modal
      {...props}
      schema={userSchema}
      children={<UserForm />}
      onSave={handleSave}
      enableDelete
    />
  )}
/>
```

For a fetch-only detail page:

```tsx
<ListPage
  actionProps={{
    enableActionCommands: true,
    onActionClick: (reason, model) => {
      if (reason === 'delete') void handleDelete(model);
    },
  }}
  onDetailPage={{
    fetch: (props) => (
      <DetailPage.Modal
        {...props}
        schema={userSchema}
        children={<UserForm />}
        onSave={handleSave}
      />
    ),
  }}
/>
```

## Row actions

```tsx
<ListPage
  actionProps={{
    actionCommandsProps: (model) => ({ showDelete: !model.isActive }),
  }}
/>
```

For a fully custom action cell:

```tsx
<ListPage
  actionProps={{
    onActionCommands: ({ model }) => (
      <Button onClick={() => openDetail(model)}>Open</Button>
    ),
  }}
/>
```

Do not add edit/delete/copy as a manual `columns` entry.

## Accessing context

```tsx
import { useListPage } from 'react-crud-mui';

function UserFilterForm() {
  const { data, dataCount, search } = useListPage<User, UserFilter>();
  return <span>{dataCount} records</span>;
}
```

Use React Hook Form to read filter values; do not maintain a duplicate filter state.

## Sub-page variants

| Component | When to use |
|-----------|-------------|
| `ListPage.Route` | Route-based list |
| `ListPage.Modal` | List inside a modal |
| `ListPage.Selection` | Selection list |
