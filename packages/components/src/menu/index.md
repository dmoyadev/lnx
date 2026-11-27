---
category: Overlays
---

<script setup lang="ts">
import { ref } from 'vue';
import { LnxMenu, type MenuItem } from '.';
import { LnxButton } from '../button';

const last = ref('');
const items: (MenuItem & { id?: string })[] = [
	{ type: 'header', label: 'Document' },
	{ id: 'rename', label: 'Rename', icon: 'lucide:pencil', shortcut: 'f2' },
	{ id: 'duplicate', label: 'Duplicate', icon: 'lucide:copy', shortcut: 'mod+d' },
	{ id: 'move', label: 'Move to…', sublabel: 'Another folder', icon: 'lucide:folder-input' },
	{ id: 'share', label: 'Share', icon: 'lucide:share', disabled: true },
	{ type: 'divider' },
	{ id: 'delete', label: 'Delete', icon: 'lucide:trash-2', danger: true },
];
</script>

# Menu

A list of actions that opens from a button, like the "More" menu of a row.

## When to use
- For actions on something, especially when they don't fit as buttons.
- To pick a value for a form, use a [Select](/components/select/).

## Examples
Arrow keys move between items, Home and End go to the first and last, Enter or Space select, and Escape or Tab close it. Bind `attrs` from the `trigger` slot to the button for screen readers. Items can have extra properties, like `id`, and they reach `select` typed.

```vue example
<div style="display: flex; align-items: center; gap: 12px">
  <LnxMenu :items @select="last = $event.id ?? ''">
    <template #trigger="{ attrs }">
      <LnxButton mode="outline" v-bind="attrs">More</LnxButton>
    </template>
  </LnxMenu>
  <span v-if="last">Selected: {{ last }}</span>
</div>
```

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MenuItem[]` | — | Actions, dividers and headers |
| `v-model:open` | `boolean` | `false` | Whether it's shown |
| `placement` | `DropdownPlacement` | `'bottom-start'` | Where it goes from the trigger. It flips when it doesn't fit |
| `width` | `number \| string` | — | Width in px or any CSS length. By default, as wide as its items |
| `closeOnSelect` | `boolean` | `true` | Closes after an item is selected |

Slots: `trigger` (with `isOpen`, `open`, `close`, `toggle` and `attrs`) and `item` (with `item`, instead of its icon, labels and shortcut). Events: `select(item)`.

### MenuItem
<<< ./types.ts#MenuItem
