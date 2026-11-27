---
category: Elements
---

<script setup lang="ts">
import { LnxCard } from '.';
import { LnxButton } from '../button';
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

# Card

A surface that groups related content, with an optional header and footer. It's also exported as `LnxBox`.

<DemoContainer
    v-slot="{ variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxCard
        v-bind="{ ...props, ...{ [showcasedProp]: variation } }"
        style="width: 100%; max-width: 360px"
    >
        <template
            v-for="[name, data] in Object.entries(componentSlots).filter(([, data]) => !!data.value)"
            :key="name"
            #[name]
        >
            <span v-html="data.value" />
        </template>
    </LnxCard>
</DemoContainer>

## When to use
- To group the content of one thing, like a summary, a setting section or an item in a grid.
- For a whole card that opens something, add `interactive`.

## Examples

### Surfaces
`flat` is bordered, `elevated` has a shadow, `glass` is translucent and blurs what's behind, and `sunk` sits into the page.

```vue example
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; width: 100%">
  <LnxCard>Flat</LnxCard>
  <LnxCard surface="elevated">Elevated</LnxCard>
  <LnxCard surface="glass">Glass</LnxCard>
  <LnxCard surface="sunk">Sunk</LnxCard>
</div>
```

### Header and footer

```vue example
<LnxCard surface="elevated" style="max-width: 360px">
  <template #title>Monthly report</template>
  <template #subtitle>Updated 2 hours ago</template>
  Sales grew 12% compared to last month.
  <template #footer>
    <LnxButton mode="outline">Open</LnxButton>
  </template>
</LnxCard>
```

### Interactive
Reacts to hover and focus. Without `as="a"` or `as="button"`, it's reached with Tab and Enter or Space click it.

```vue example
<LnxCard interactive padding="lg" style="max-width: 360px" @click="() => {}">
  <template #title>Project Atlas</template>
  4 open tasks
</LnxCard>
```

<!--@api-->
