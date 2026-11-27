---
category: Elements
---

<script setup lang="ts">
import { LnxProgress } from '.';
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

# Progress

A bar with how much of a task is done, like an upload or the steps of an onboarding.

<DemoContainer
    v-slot="{ variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxProgress
        v-bind="{ ...props, ...{ [showcasedProp]: variation } }"
        style="width: 100%"
    >
        <template
            v-for="[name, data] in Object.entries(componentSlots).filter(([, data]) => !!data.value)"
            :key="name"
            #[name]
        >
            <span v-html="data.value" />
        </template>
    </LnxProgress>
</DemoContainer>

## When to use
- For work that takes more than a couple of seconds. With a `value` when it's known, `indeterminate` when it isn't.
- For a short wait in a button or a small area, use a [Spinner](/components/spinner/).

## Examples

```vue example
<div style="display: grid; gap: 16px; width: 100%">
  <LnxProgress :value="40" label="Uploading report.pdf" show-value />
  <LnxProgress :value="3" :max="5" variant="success" size="sm" label="Profile completed" />
  <LnxProgress indeterminate size="lg" label="Preparing the export" />
</div>
```

<!--@api-->
