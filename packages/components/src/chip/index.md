---
category: Forms
---

<script setup lang="ts">
import { ref } from 'vue';
import { LnxChip } from '.';
import { LnxAvatar } from '../avatar';
import { useComponent } from './docs.js';

const filters = ref({ open: true, mine: false, urgent: false });
const people = ref(['Daniel Moya', 'Marc Puig', 'Laia Vidal']);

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

# Chip

A compact value that can be selected, like a filter, or removed, like a tag or a recipient.

<DemoContainer
    v-slot="{ addEmit, variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:events="componentEvents"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxChip
        v-bind="{ ...props, ...{ [showcasedProp]: variation } }"
        :selected="showcasedProp === 'v-model:selected' ? variation : componentProps['v-model:selected'].value"
        @update:selected="componentProps['v-model:selected'].value = $event; addEmit('update:selected', $event)"
        @remove="addEmit('remove')"
    >
        <template
            v-for="[name, data] in Object.entries(componentSlots).filter(([, data]) => !!data.value)"
            :key="name"
            #[name]
        >
            <span v-html="data.value" />
        </template>
    </LnxChip>
</DemoContainer>

## When to use
- For filters that toggle on and off, or values added to a field, like tags or recipients.
- For a status that can't be changed, use a [Badge](/components/badge/).

## Examples

### Filters
Binding `v-model:selected` turns the chip into a toggle button, read out as pressed or not pressed.

```vue example
<div style="display: flex; flex-wrap: wrap; gap: 8px">
  <LnxChip v-model:selected="filters.open">Open</LnxChip>
  <LnxChip v-model:selected="filters.mine">Assigned to me</LnxChip>
  <LnxChip v-model:selected="filters.urgent" disabled>Urgent</LnxChip>
</div>
```

### Removable
`removable` shows an × that emits `remove`. On a toggle chip, Backspace and Delete remove it too.

```vue example
<div style="display: flex; flex-wrap: wrap; gap: 8px">
  <LnxChip
    v-for="person in people"
    :key="person"
    removable
    @remove="people = people.filter(name => name !== person)"
  >
    <template #avatar><LnxAvatar :name="person" /></template>
    {{ person }}
  </LnxChip>
</div>
```

<!--@api-->
