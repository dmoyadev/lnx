---
category: Elements
---

<script setup lang="ts">
import { ref } from 'vue';
import { LnxAlert } from '.';
import { LnxButton } from '../button';
import { useComponent } from './docs.js';

const isOpen = ref(true);

const {
    componentProps,
    props,
    componentSlots,
    componentEvents,
    componentCSSVars,
    demoCode,
    reset,
} = useComponent();
</script>

# Alert

A message inside the page about something people should know, like an error loading data or a change that needs attention.

<DemoContainer
    v-slot="{ addEmit, variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:events="componentEvents"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxAlert
        v-bind="{ ...props, ...{ [showcasedProp]: variation } }"
        :open="componentProps['v-model:open'].value"
        style="width: 100%"
        @close="addEmit('close')"
        @update:open="componentProps['v-model:open'].value = $event; addEmit('update:open', $event)"
    >
        <template
            v-for="[name, data] in Object.entries(componentSlots).filter(([, data]) => !!data.value)"
            :key="name"
            #[name]
        >
            <span v-html="data.value" />
        </template>
    </LnxAlert>
</DemoContainer>

## When to use
- For a message that stays on the page while it applies, like a sync error or a trial about to end.
- For a short confirmation of an action that goes away by itself, use a [toast](/components/toaster/).

## Examples

### Variants
Danger and warning alerts are read out at once by screen readers; the others politely.

```vue example
<div style="display: grid; gap: 12px; width: 100%">
  <LnxAlert>Your changes are saved as a draft.</LnxAlert>
  <LnxAlert variant="success" title="Invoice sent">Laia will get it by email.</LnxAlert>
  <LnxAlert variant="warning">Your trial ends in 3 days.</LnxAlert>
  <LnxAlert variant="danger" title="Couldn't sync">
    Check your connection.
    <template #action><LnxButton mode="outline" variant="danger">Retry</LnxButton></template>
  </LnxAlert>
  <LnxAlert variant="neutral">Maintenance on Sunday from 2:00 to 4:00.</LnxAlert>
</div>
```

### Closable
`closable` shows a close button. Bind `v-model:open` to bring it back.

```vue example
<div style="display: grid; gap: 12px; width: 100%">
  <LnxAlert v-model:open="isOpen" closable>You can close this one.</LnxAlert>
  <LnxButton v-if="!isOpen" mode="outline" @click="isOpen = true">Show again</LnxButton>
</div>
```

<!--@api-->
