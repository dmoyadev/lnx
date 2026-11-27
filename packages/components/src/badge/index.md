---
category: Elements
---

<script setup lang="ts">
import { LnxBadge } from '.';
import { useComponent } from './docs.js';

const {
    componentProps,
    props,
    componentSlots,
    componentCSSVars,
    demoCode,
    reset,
} = useComponent();
</script>

# Badge

A short label with a status or a count, like "New", "Paid" or "3".

<DemoContainer
    v-slot="{ variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxBadge v-bind="{ ...props, ...{ [showcasedProp]: variation } }">
        <template
            v-for="[name, data] in Object.entries(componentSlots).filter(([, data]) => !!data.value)"
            :key="name"
            #[name]
        >
            <span v-html="data.value" />
        </template>
    </LnxBadge>
</DemoContainer>

## When to use
- For a status or a count next to a title, in a table cell or on a tab.
- For a value people can select or remove, like a filter, use a [Chip](/components/chip/).

## Examples

### Variants and modes
The variants are the colors of the [Button](/components/button/). `soft` is tinted, `solid` filled and `outline` only bordered.

```vue example
<div style="display: flex; flex-wrap: wrap; gap: 8px">
  <LnxBadge>Draft</LnxBadge>
  <LnxBadge variant="primary">New</LnxBadge>
  <LnxBadge variant="success" mode="solid">Paid</LnxBadge>
  <LnxBadge variant="warning" mode="outline">Pending</LnxBadge>
  <LnxBadge variant="danger" dot>Overdue</LnxBadge>
</div>
```

### Sizes and a dot alone
Without text, `dot` shows only the dot, like a status. Give it an `aria-label` so screen readers have something to read.

```vue example
<div style="display: flex; align-items: center; gap: 8px">
  <LnxBadge size="sm">sm</LnxBadge>
  <LnxBadge>md</LnxBadge>
  <LnxBadge size="lg">lg</LnxBadge>
  <LnxBadge variant="success" dot aria-label="Online" />
</div>
```

<!--@api-->
