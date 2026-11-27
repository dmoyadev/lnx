---
category: Overlays
---

<script setup lang="ts">
import { LnxTooltip } from '.';
import { LnxButton } from '../button';
import { LnxIcon } from '../icon';
import { useComponent } from './docs.js';

const {
    componentProps,
    props,
    componentSlots,
    demoCode,
    reset,
} = useComponent();
</script>

# Tooltip

A short hint about an element, shown when the pointer rests on it or it gets the keyboard focus. Screen readers read it as the description of the element, and Escape hides it.

<DemoContainer
    v-slot="{ variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxTooltip v-bind="{ ...props, ...{ [showcasedProp]: variation } }">
        <LnxButton mode="outline">Hover or focus me</LnxButton>
        <template
            v-if="componentSlots.content.value"
            #content
        >
            <span v-html="componentSlots.content.value" />
        </template>
    </LnxTooltip>
</DemoContainer>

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

<!--@api-->
