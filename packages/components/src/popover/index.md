---
category: Overlays
---

<script setup lang="ts">
import { ref } from 'vue';
import { LnxPopover } from '.';
import { LnxButton } from '../button';
import { LnxInput } from '../input';

const isOpen = ref(false);
</script>

# Popover

Interactive content next to the element that opens it, like a small form or details. It's shown above everything, also inside a [Modal](/components/modal/).

## When to use
- For content people interact with, like a quick edit or filters.
- For a list of actions, use a [Menu](/components/menu/). For a plain hint, a [Tooltip](/components/tooltip/).

## Examples

### Click to open
The focus goes into the popover when it opens; Escape, Tab out of it and clicking outside close it, and the focus goes back to the button. Bind `attrs` from the `trigger` slot to the button for screen readers.

```vue example
<LnxPopover label="Rename">
  <template #trigger="{ attrs }">
    <LnxButton mode="outline" v-bind="attrs">Rename</LnxButton>
  </template>
  <template #default="{ close }">
    <div style="display: grid; gap: 8px; padding: 12px; width: 240px">
      <LnxInput aria-label="Name" placeholder="New name" />
      <LnxButton @click="close()">Save</LnxButton>
    </div>
  </template>
</LnxPopover>
```

### Controlled
With `trigger="manual"`, only `v-model:open` opens and closes it.

```vue example
<LnxPopover v-model:open="isOpen" trigger="manual" placement="right">
  <template #trigger="{ attrs }">
    <LnxButton mode="outline" v-bind="attrs" @click="isOpen = !isOpen">Toggle</LnxButton>
  </template>
  <p style="margin: 0; padding: 12px">Opened from outside.</p>
</LnxPopover>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model:open` | `boolean` | `false` | Whether it's shown |
| `trigger` | `'click' \| 'manual'` | `'click'` | Opened by clicking the trigger, or only with `v-model:open` |
| `placement` | `DropdownPlacement` | `'bottom-start'` | Where it goes from the trigger. It flips when it doesn't fit |
| `width` | `DropdownWidth` | `'content'` | As wide as its content, as the trigger, or at least as the trigger |
| `offsetY` | `number` | `6` | Space between the trigger and the popover |
| `label` | `string` | — | What screen readers call it, when it has no heading |

Slots: `trigger` and `default`, both with `isOpen`, `open`, `close` and `toggle`; `trigger` also gets `attrs`.
