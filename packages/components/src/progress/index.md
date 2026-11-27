---
category: Elements
---

<script setup lang="ts">
import { LnxProgress } from '.';
</script>

# Progress

A bar with how much of a task is done, like an upload or the steps of an onboarding.

## When to use
- For work that takes more than a couple of seconds. With a `value` when it's known, `indeterminate` when it isn't.
- For a short wait in a button or a small area, use a [Spinner](/components/spinner/).

## Examples

```vue example
<div style="display: grid; gap: 16px; width: 100%">
  <LnxProgress :value="40" label="Uploading report.pdf" show-value />
  <LnxProgress :value="3" :max="5" variant="success" size="sm" label="Profile completed" />
  <LnxProgress indeterminate size="lg" label="Preparing the export" />
</div>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | How much is done, from 0 to `max`. Without it, the bar is indeterminate |
| `max` | `number` | `100` | The value when it's complete |
| `indeterminate` | `boolean` | `false` | A bar that moves without a value |
| `variant` | `ButtonVariant` | `'primary'` | Color of the bar |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Thickness of the bar |
| `label` | `string` | — | What is in progress. Shown above the bar and read by screen readers |
| `showValue` | `boolean` | `false` | Shows the percentage next to the label |
