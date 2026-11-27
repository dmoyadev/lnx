---
category: Elements
---

<script setup lang="ts">
import { LnxSpinner } from '.';
</script>

# Spinner

Shows that something is loading. Buttons, checkboxes and switches show it themselves with `is-loading`.

## Examples

```vue example
<div style="display: flex; align-items: center; gap: 16px">
  <LnxSpinner size="sm" />
  <LnxSpinner />
  <LnxSpinner size="lg" variant="primary" />
  <LnxSpinner :size="40" variant="success" />
  <span>Loading messages <LnxSpinner /></span>
</div>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'sm' \| 'md' \| 'lg' \| number \| string` | `'1em'` | Size. By default, as big as the text |
| `variant` | `ButtonVariant` | — | Color. By default, the color of the text |
| `label` | `string` | `loading` text of `createLnx` | Read out by screen readers. An empty string hides it from them, for a spinner next to text that already says it |
