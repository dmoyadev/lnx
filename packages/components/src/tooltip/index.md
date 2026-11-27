---
category: Overlays
---

<script setup lang="ts">
import { LnxTooltip } from '.';
import { LnxButton } from '../button';
import { LnxIcon } from '../icon';
</script>

# Tooltip

A short hint about an element, shown when the pointer rests on it or it gets the keyboard focus. Screen readers read it as the description of the element.

## When to use
- To name an icon button, or to show the shortcut of an action.
- Never for something people must read to use the page: touch screens don't show it.

## Examples

```vue example
<div style="display: flex; gap: 12px">
  <LnxTooltip text="Archive">
    <LnxButton shape="icon" mode="outline" aria-label="Archive"><LnxIcon icon="lucide:archive" /></LnxButton>
  </LnxTooltip>
  <LnxTooltip text="Search" shortcut="mod+k" placement="bottom">
    <LnxButton mode="outline">Search</LnxButton>
  </LnxTooltip>
  <LnxTooltip placement="right">
    <LnxButton mode="outline">Rich content</LnxButton>
    <template #content><strong>Tip:</strong> drag to reorder</template>
  </LnxTooltip>
</div>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | `''` | What the tooltip says |
| `placement` | `DropdownPlacement` | `'top'` | Where it goes from the element. It flips when it doesn't fit |
| `openDelay` | `number` | `400` | Milliseconds the pointer must rest before it shows. Keyboard focus shows it at once |
| `closeDelay` | `number` | `100` | Milliseconds before it hides |
| `shortcut` | `string` | — | A keyboard shortcut shown after the text, like `'mod+k'` |
| `disabled` | `boolean` | `false` | Never shows |

Slots: `default` (the element, which should be focusable) and `content` (instead of `text`). Escape hides it.
