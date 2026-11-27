---
category: Elements
---

<script setup lang="ts">
import { LnxDivider } from '.';
</script>

# Divider

A line between groups of content, across or between elements in a row.

## Examples

### Horizontal, with a label

```vue example
<div style="width: 100%">
  <p style="margin: 0">Sign in with your email</p>
  <LnxDivider>or</LnxDivider>
  <p style="margin: 0">Continue with a passkey</p>
  <LnxDivider subtle />
</div>
```

### Vertical

```vue example
<div style="display: flex; align-items: center">
  <span>Edit</span>
  <LnxDivider orientation="vertical" />
  <span>Share</span>
  <LnxDivider orientation="vertical" />
  <span>Delete</span>
</div>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | A line across, or one between elements in a row |
| `subtle` | `boolean` | `false` | A fainter line |

Slots: `default` (a label in the middle, like "or"). The space around it is `--lnx-divider-spacing`.
