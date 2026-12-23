---
applyTo: "**/*.tsx"
---

# Tables and Editable Lists — Usage Patterns

## ActionTable

Use `ActionTable` for row actions on a standalone table.

```tsx
import { ActionTable } from 'react-crud-mui';

<ActionTable<User>
  columns={columns}
  data={users}
  enableActionCommands
  actionCommandsProps={{ showCopy: false, showView: false }}
  onActionClick={(action, record) => handleAction(action, record)}
/>
```

Conditional action commands:

```tsx
<ActionTable<User>
  columns={columns}
  data={users}
  actionCommandsProps={(model) => ({ showDelete: !model.isActive })}
  onActionClick={handleAction}
/>
```

Custom action cell:

```tsx
<ActionTable<User>
  columns={columns}
  data={users}
  onActionCommands={({ model }) => (
    <Button onClick={() => openDetail(model)}>Open</Button>
  )}
  onActionClick={handleAction}
/>
```

Routing action props:

- `ActionTable`: pass props directly.
- `ListPage`: pass through `actionProps`.
- `EditableList`: pass table/action props directly.

Do not add a manual action column to `columns`.

## EditableList

`EditableList` edits a React Hook Form field array.

```tsx
import { EditableList } from 'react-crud-mui';

<EditableList<OrderForm, OrderLine, 'lines'>
  name="lines"
  columns={lineColumns}
  newItemTitle="New line"
  enableDeleteAllButton
  detailPageProps={{
    schema: lineSchema,
    defaultValues: lineDefaults,
    children: <LineForm />,
  }}
  uniqueFields={[
    { fields: ['productId'], message: 'Product already added' },
  ]}
/>
```

For composite uniqueness:

```tsx
uniqueFields={[
  {
    fields: ['warehouseId', 'productId'],
    message: 'This warehouse/product combination already exists',
  },
]}
```

Use `detailType="modal"`, `"drawer"`, or `"simple"` to select the embedded detail presentation. Use `onSave`, `onDelete`, `onLayout`, and `onCommands` for custom behavior.

`uniqueFields` performs the duplicate check; do not duplicate it manually in `onSave`.
