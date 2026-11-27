---
category: Overlays
---

<script setup lang="ts">
import { ref } from 'vue';
import { LnxPopover } from '.';
import { LnxButton } from '../button';
import { LnxInput } from '../input';
import { useComponent } from './docs.js';

const isOpen = ref(false);

const {
    componentProps,
    props,
    componentSlots,
    componentEvents,
    demoCode,
    reset,
} = useComponent();
</script>

# Popover

Interactive content next to the element that opens it, like a small form or details. It's shown above everything, also inside a [Modal](/components/modal/).

<DemoContainer
    v-slot="{ addEmit, variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:events="componentEvents"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxPopover
        v-bind="{ ...props, ...{ [showcasedProp]: variation } }"
        :open="componentProps['v-model:open'].value"
        @update:open="componentProps['v-model:open'].value = $event; addEmit('update:open', $event)"
    >
        <template #trigger="{ attrs }">
            <LnxButton mode="outline" v-bind="attrs">Details</LnxButton>
        </template>
        <p style="margin: 0" v-html="componentSlots.default.value" />
    </LnxPopover>
</DemoContainer>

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

<!--@api-->
