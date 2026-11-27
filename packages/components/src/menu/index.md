---
category: Overlays
---

<script setup lang="ts">
import { ref } from 'vue';
import { LnxMenu, type MenuItem } from '.';
import { LnxButton } from '../button';
import { useComponent } from './docs.js';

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

const {
    componentProps,
    props,
    componentSlots,
    componentEvents,
    demoCode,
    reset,
} = useComponent();
</script>

# Menu

A list of actions that opens from a button, like the "More" menu of a row.

<DemoContainer
    v-slot="{ addEmit, variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:events="componentEvents"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxMenu
        v-bind="{ ...props, ...{ [showcasedProp]: variation } }"
        @update:open="addEmit('update:open', $event)"
        @select="addEmit('select', $event)"
    >
        <template #trigger="{ attrs }">
            <LnxButton mode="outline" v-bind="attrs">More</LnxButton>
        </template>
    </LnxMenu>
</DemoContainer>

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

<!--@api-->

## Types

### MenuItem
<<< ./types.ts#MenuItem
