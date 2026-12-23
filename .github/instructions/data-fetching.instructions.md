---
applyTo: "**/*.ts,**/*.tsx"
---

# Data and Form State — Usage Patterns

This library provides CRUD UI state and React Hook Form integration, but it does not provide an HTTP/query abstraction.

Use application services or the existing HTTP library for transport. Keep transport callbacks connected to package props.

## Package form hook

```tsx
import { useForm } from 'react-crud-mui';

const form = useForm<UserForm>({
  schema: userSchema,
  defaultValues: { name: '', email: '' },
});

const model = await form.getFormModel();
```

`useForm` wraps React Hook Form's `useForm`, adds Zod resolution, and adds `getFormModel()`.

## List data

```tsx
<ListPage<User, UserFilter>
  title="Users"
  columns={columns}
  data={users}
  dataCount={total}
  loading={loading}
  error={error}
  defaultValues={filters}
  onNeedData={(filter, meta) => {
    void loadUsers(filter, meta);
  }}
/>
```

`onNeedData` runs for search, paging, sorting, clearing, tabs, and server-side column filters.
Set `tableMode="client"` for local TanStack operations; the default is `server`.

## Detail data

```tsx
<DetailPage<User>
  reason="fetch"
  data={selectedUser}
  schema={userSchema}
  onSave={async ({ model, reason, mode }) => saveUser(model, reason, mode)}
  onDelete={async ({ model }) => deleteUser(model.id)}
/>
```

`onSave` and `onDelete` receive both the validated model and CRUD context. If `onSave` returns a model, DetailPage resets the form from that result.
