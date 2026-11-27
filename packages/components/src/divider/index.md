---
category: Elements
---

<script setup lang="ts">
import { LnxDivider } from '.';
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

# Divider

A line between groups of content, across or between elements in a row.

<DemoContainer
    v-slot="{ variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:slots="componentSlots"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <div :style="(showcasedProp === 'orientation' ? variation : props.orientation) === 'vertical' ? 'display: flex; align-items: center; height: 5em' : 'width: 100%'">
        <span>Edit</span>
        <LnxDivider v-bind="{ ...props, ...{ [showcasedProp]: variation } }">
            <template
                v-for="[name, data] in Object.entries(componentSlots).filter(([, data]) => !!data.value)"
                :key="name"
                #[name]
            >
                <span v-html="data.value" />
            </template>
        </LnxDivider>
        <span>Share</span>
    </div>
</DemoContainer>

## Examples

### Horizontal, with a label

```vue example
<div style="width: 100%">
  <p style="margin: 0">Sign in with your email</p>
  <LnxDivider>or</LnxDivider>
  <p style="margin: 0">Continue with a passkey</p>
  <LnxDivider subtle />
</div>
```

### Vertical

```vue example
<div style="display: flex; align-items: center">
  <span>Edit</span>
  <LnxDivider orientation="vertical" />
  <span>Share</span>
  <LnxDivider orientation="vertical" />
  <span>Delete</span>
</div>
```

<!--@api-->
