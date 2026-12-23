---
applyTo: "**/*.tsx"
---

# DetailPage — Usage Patterns

**Import:** `import { DetailPage } from 'react-crud-mui'`

## Basic usage

```tsx
<DetailPage<UserForm>
  title="User"
  schema={schema}
  defaultValues={{ name: '', email: '' }}
  reason="create"
  data={selectedUser}
  onSave={async ({ model, reason }) =>
    reason === 'create' ? createUser(model) : updateUser(model)
  }
  onDelete={async ({ model }) => deleteUser(model.id)}
  enableDelete
>
  <UserFormContent />
</DetailPage>
```

Reasons are `create`, `fetch`, `copy`, and `view`. `data` supplies fetched or copied record values.

## Tabs and panels

The `Page` layout props support tabs and panels. Pass `tabs` or `panels` from the DetailPage's inherited page props.

```tsx
<DetailPage
  tabs={[
    { key: 'general', label: 'General', children: <GeneralFields /> },
    { key: 'lines', label: 'Lines', children: <LineFields /> },
  ]}
/>
```

Panels use `key`, `label`, `children`, and optional `defaultExpanded`:

```tsx
<DetailPage
  panels={[
    { key: 'personal', label: 'Personal', children: <PersonalFields /> },
    { key: 'contact', label: 'Contact', children: <ContactFields />, defaultExpanded: true },
  ]}
/>
```

For complex custom layouts, use `onLayout`, `onCommands`, and `onHeader` rather than reimplementing the form state.

## Command buttons

- `onExtraCommands` adds commands beside the built-in command bar.
- `onCommands` replaces/customizes the command bar.
- Use `DetailPage.Commands` when wrapping the default commands.

```tsx
<DetailPage
  onExtraCommands={() => (
    <Button variant="outlined" onClick={handlePreview}>Preview</Button>
  )}
/>
```

## Context hooks

```tsx
import { useDetailPage } from 'react-crud-mui';
import { useFormContext } from 'react-hook-form';

function UserFormContent() {
  const { data, reason, save } = useDetailPage<UserForm>();
  const form = useFormContext<UserForm>();
  const name = form.watch('name');
  return <Field.Input name="name" label="Name" />;
}
```

Do not maintain a parallel record state or call save APIs directly inside child controls.

## Route params

```tsx
import { useDetailPageRouteParams } from 'react-crud-mui';

const { reason, id, segment, setSegment } = useDetailPageRouteParams();
```

Prefer this package hook over direct `useParams()` or `useSearchParams()` access for DetailPage routes.

## Sub-page variants

| Component | When to use |
|-----------|-------------|
| `DetailPage.Modal` | Form in a modal |
| `DetailPage.Drawer` | Form in a drawer |
| `DetailPage.Popover` | Form in a popover |
| `DetailPage.Route` | Route-based form |
| `DetailPage.RouteModal` | Route-based modal |
