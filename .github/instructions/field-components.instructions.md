---
applyTo: "**/*.tsx"
---

# Field Components — Usage Patterns

**Import:** `import { Field } from 'react-crud-mui'`

Fields must be rendered inside a package or React Hook Form `FormProvider`. Each sub-component accepts `name`, and most accept `label` and MUI/control props.

## Available sub-components

| Sub-component | Use |
|---------------|-----|
| `Field.Input` | Text input |
| `Field.Search` | Search input |
| `Field.TextArea` | Multi-line input is not a separate wrapper; use MUI `TextField` with `Field` render if needed |
| `Field.Checkbox` | Checkbox |
| `Field.Switch` | Toggle |
| `Field.Combobox` | Model-based combobox |
| `Field.Select` | MUI dropdown |
| `Field.RadioGroup` | Radio group |
| `Field.DatePicker` | MUI X date picker |
| `Field.DateRangePicker` | Date range picker |
| `Field.PanelSelect` | Card/panel selection |
| `Field.NumberInput` | Number input |
| `Field.MoneyInput` | Currency input |
| `Field.MaskedInput` | Masked input |
| `Field.PhoneInput` | Phone input |
| `Field.Button`, `Field.Watch`, `Field.Set`, `Field.Group`, `Field.With` | Form actions, debugging/watch, field grouping |

## Key patterns

```tsx
<Field.Input name="name" label="Name" />

<Field.Select<User>
  name="userId"
  label="User"
  data={users}
  valueField="id"
/>

<Field.Combobox name="country" label="Country" data={countries} />

<Field.DatePicker name="startDate" label="Start date" />
<Field.DateRangePicker name="dateRange" label="Date range" />
<Field.PanelSelect name="deliveryType" label="Delivery type" data={deliveryOptions} />
<Field.Checkbox name="isActive" label="Active" />
<Field.Switch name="isActive" label="Active" />
```

`Field.MaskedInput` uses IMask pattern syntax (for example, `0` is a digit).
Its `onChange` receives the masked and unmasked strings. The form stores the
masked string by default; `storeValue` can select `unmasked` or `stripped`.
Validate the selected stored value in the schema. Use `lazy` to hide unfilled
positions. Masks and event-based callbacks from the former `react-input-mask`
implementation must be migrated.

For a custom control, use the form-bound `Field` render prop:

```tsx
<Field name="coords" render={(field, fieldState) => (
  <MyMapPicker
    {...field}
    error={fieldState.invalid}
  />
)} />
```

Spread `field` (`value`, `onChange`, `onBlur`, `ref`) into the control. Do not maintain a separate `useState` copy of the bound value.
