---
category: Elements
---

<script setup lang="ts">
import { LnxAvatar } from '.';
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

# Avatar

The picture of a person or an organization, with their initials when there is no picture or it fails to load.

<DemoContainer
    v-slot="{ variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxAvatar v-bind="{ ...props, ...{ [showcasedProp]: variation } }">
        <template
            v-for="[name, data] in Object.entries(componentSlots).filter(([, data]) => !!data.value)"
            :key="name"
            #[name]
        >
            <span v-html="data.value" />
        </template>
    </LnxAvatar>
</DemoContainer>

## Examples

### Picture, initials and status

```vue example
<div style="display: flex; align-items: center; gap: 12px">
  <LnxAvatar src="https://i.pravatar.cc/80?img=5" name="Daniel Moya" status="online" />
  <LnxAvatar name="Marc Puig" status="busy" />
  <LnxAvatar src="/broken.png" name="Laia Vidal" status="away" />
  <LnxAvatar name="Acme Inc" shape="rounded" status="offline" />
</div>
```

### Sizes
`sm`, `md` and `lg` follow the control heights; a number is in px, and any CSS length works too.

```vue example
<div style="display: flex; align-items: center; gap: 12px">
  <LnxAvatar name="Daniel Moya" size="sm" />
  <LnxAvatar name="Daniel Moya" />
  <LnxAvatar name="Daniel Moya" size="lg" />
  <LnxAvatar name="Daniel Moya" :size="64" />
</div>
```

<!--@api-->
