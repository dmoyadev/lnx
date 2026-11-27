---
category: Elements
---

<script setup lang="ts">
import { LnxAvatar } from '.';
</script>

# Avatar

The picture of a person or an organization, with their initials when there is no picture or it fails to load.

## Examples

### Picture, initials and status

```vue example
<div style="display: flex; align-items: center; gap: 12px">
  <LnxAvatar src="https://i.pravatar.cc/80?img=5" name="Ana López" status="online" />
  <LnxAvatar name="Marc Puig" status="busy" />
  <LnxAvatar src="/broken.png" name="Laia Vidal" status="away" />
  <LnxAvatar name="Acme Inc" shape="rounded" status="offline" />
</div>
```

### Sizes
`sm`, `md` and `lg` follow the control heights; a number is in px, and any CSS length works too.

```vue example
<div style="display: flex; align-items: center; gap: 12px">
  <LnxAvatar name="Ana López" size="sm" />
  <LnxAvatar name="Ana López" />
  <LnxAvatar name="Ana López" size="lg" />
  <LnxAvatar name="Ana López" :size="64" />
</div>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — | URL of the picture |
| `name` | `string` | — | Whose avatar it is. Its initials are the fallback, and screen readers read it |
| `alt` | `string` | — | What screen readers read, instead of the name |
| `size` | `'sm' \| 'md' \| 'lg' \| number \| string` | `'md'` | Size |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | A circle, or a square with rounded corners |
| `status` | `'online' \| 'offline' \| 'busy' \| 'away'` | — | A dot in the corner |

Slots: `default` (the fallback instead of the initials, like an icon).
