# Migration guide

What to change in your code when a version renames or removes something. Each section only lists breaking changes: the [changelog](/components/CHANGELOG) has everything else.

## From 0.11 to 0.12

### Styles are inside `@layer lnx`
`base.css` now ships in a cascade layer, so any rule of your app that isn't in a layer wins over it without `!important`. Remove the `!important` you added to override the library. If your app puts its own CSS in layers, declare `lnx` first so yours win:
```css
@layer lnx, app;
```

### Headings and text sizes are opt-in
`base.css` no longer styles `h1`–`h6`, `<small>` nor the font size of `:root`, so it doesn't fight the typography of your app. To keep the old look, add the `lnx-typography` class to `<body>` or to the container that should have it:
```html
<body class="lnx-typography">
```

### `--lnx-control-height-small` and `--lnx-control-height-large` are renamed
They are now `--lnx-control-height-sm` and `--lnx-control-height-lg`, next to the new `--lnx-control-height-md`. The `lnx-size-small` and `lnx-size-large` classes still work, as do the new `lnx-size-sm`, `lnx-size-md` and `lnx-size-lg`.

### `LnxDropdown` is no longer full width
It renders a `<div class="lnx-dropdown">` instead of a `<details class="dropdown">`, and is only as wide as its trigger. Add `is-block` where it should fill its container, like a field, and use `v-model:open` instead of `is-open`:

::: code-group
```vue [Before (0.11)]
<LnxDropdown :is-open="isOpen">
  <LnxInput @focus="isOpen = true" />
  <template #content>…</template>
</LnxDropdown>
```
```vue [After (0.12)]
<LnxDropdown v-model:open="isOpen" is-block>
  <template #trigger>
    <LnxInput @focus="isOpen = true" />
  </template>
  <template #content>…</template>
</LnxDropdown>
```
:::

## From 0.9 to 0.10

### `LnxButton` no longer submits forms by default
A `LnxButton` that renders a `<button>` now gets `type="button"`, so clicking it inside a `<form>` no longer submits the form. Add `type="submit"` to the buttons that should:

::: code-group
```vue [Before (0.9)]
<form @submit.prevent="save">
  <LnxButton>Save</LnxButton>
</form>
```
```vue [After (0.10)]
<form @submit.prevent="save">
  <LnxButton type="submit">Save</LnxButton>
</form>
```
:::

## From 0.8 to 0.9

Buttons and form fields now share one set of [size variables](/get-started#sizing), so they always line up side by side. Sizes are no longer props.

### `LnxButton` has no `size` prop
The `size` prop, `BUTTON_SIZES` and the `ButtonSize` type are gone, so remove them from your code and imports. To change the size of a button, set the control variables on it, or on any element that contains it:

::: code-group
```vue [Before (0.8)]
<LnxButton :size="BUTTON_SIZES.LARGE">Save</LnxButton>
```
```vue [After (0.9)]
<LnxButton class="large">Save</LnxButton>

<style scoped>
.large {
  --lnx-control-height: 52px;
  --lnx-control-padding-x: var(--lnx-spacing-5);
  --lnx-control-font-size: var(--lnx-font-size-body);
}
</style>
```
:::

These values match the old sizes:

| Old `size` | `--lnx-control-height` | `--lnx-control-padding-x` | `--lnx-control-font-size` |
|---|---|---|---|
| `small` | `26px` | `var(--lnx-spacing-2)` | `var(--lnx-font-size-small)` |
| `medium` (default) | `40px` | `var(--lnx-spacing-3)` | `var(--lnx-font-size-body)` |
| `large` | `52px` | `var(--lnx-spacing-5)` | `var(--lnx-font-size-body)` |

### Buttons and fields are smaller by default
They are now 28px high with small text. The default button used to be 40px high. To keep the 0.8 look across your app, set the `medium` values on `:root`:

```scss [custom-theme.scss]
:root {
  --lnx-control-height: 40px;
  --lnx-control-padding-x: var(--lnx-spacing-3);
  --lnx-control-font-size: var(--lnx-font-size-body);
}
```

Inputs, selects, date pickers and OTP inputs use the same variables, so they grow with the buttons and keep lining up.
