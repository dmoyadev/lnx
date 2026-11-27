---
category: Elements
---

<script setup lang="ts">
import { LnxBadge } from '.';
</script>

# Badge

A short label with a status or a count, like "New", "Paid" or "3".

## When to use
- For a status or a count next to a title, in a table cell or on a tab.
- For a value people can select or remove, like a filter, use a [Chip](/components/chip/).

## Examples

### Variants and modes
The variants are the colors of the [Button](/components/button/). `soft` is tinted, `solid` filled and `outline` only bordered.

```vue example
<div style="display: flex; flex-wrap: wrap; gap: 8px">
  <LnxBadge>Draft</LnxBadge>
  <LnxBadge variant="primary">New</LnxBadge>
  <LnxBadge variant="success" mode="solid">Paid</LnxBadge>
  <LnxBadge variant="warning" mode="outline">Pending</LnxBadge>
  <LnxBadge variant="danger" dot>Overdue</LnxBadge>
</div>
```

### Sizes and a dot alone
Without text, `dot` shows only the dot, like a status. Give it an `aria-label` so screen readers have something to read.

```vue example
<div style="display: flex; align-items: center; gap: 8px">
  <LnxBadge size="sm">sm</LnxBadge>
  <LnxBadge>md</LnxBadge>
  <LnxBadge size="lg">lg</LnxBadge>
  <LnxBadge variant="success" dot aria-label="Online" />
</div>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `ButtonVariant` | `'grayscale'` | Color of the badge |
| `mode` | `'soft' \| 'solid' \| 'outline'` | `'soft'` | A tinted background, a filled one, or only a border |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size |
| `dot` | `boolean` | `false` | A dot before the text, or only the dot when there is no text |

Slots: `default` (the text) and `icon` (an icon before it).
