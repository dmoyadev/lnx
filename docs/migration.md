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

### Colors are darker where they were too light to read
Muted text, the borders of fields, checkboxes, radios and the switch, colored text and the focus ring now reach the WCAG AA contrast: 4.5:1 for text and 3:1 for borders and focus. They come from new tokens, which a custom theme gets from its own colors without doing anything:

| Token | What it colors | Default |
|---|---|---|
| `--lnx-color-focus` | The focus ring | The text color |
| `--lnx-color-border-strong` | Borders of fields, checkboxes and radios, and the switch track | `gray-6`, `gray-5` in dark mode |
| `--lnx-color-primary-text`, `-danger-text`, `-warning-text`, `-success-text`, `-info-text` | Colored text on light backgrounds: outline, clear, link and soft buttons, soft and outline badges, and error messages | The color mixed with 50% black, the color itself in dark mode |

The states shown in the primary color use `--lnx-color-primary-text` too, so they stand out from the background: the selected days and today in the calendar, checked checkboxes, switches and radio chips, the selected tab, selected chips and the progress bar. The text and check marks on them use `--lnx-color-surface`, white in light mode, and the switch thumb is dark in dark mode.

If your theme set `--lnx-color-text-muted` or used `--lnx-color-border` for fields, check that they still reach those contrasts.

### Toasts with undo, an action or the danger variant stay until they're closed
They used to go away after 7 or 9 seconds, before many people could read them or reach their buttons. Pass `duration` only if the toast has nothing people need to act on.

### Loading buttons, checkboxes and switches keep the focus
While `is-loading`, they get `aria-disabled="true"` instead of `disabled`, so the focus doesn't jump to the page. They still ignore clicks. If your CSS styles them with `:disabled`, add `[aria-disabled="true"]`.

### `LnxKbd` is read by screen readers
It used to be hidden from them; now it says the combo, with `mod` as Command or Ctrl. Remove any text you added next to it only for screen readers.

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
