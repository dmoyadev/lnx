---
category: Elements
---

<script setup lang="ts">
import { LnxSpinner } from '.';
import { useComponent } from './docs.js';

const {
    componentProps,
    props,
    componentCSSVars,
    demoCode,
    reset,
} = useComponent();
</script>

# Spinner

Shows that something is loading. Buttons, checkboxes and switches show it themselves with `is-loading`.

<DemoContainer
    v-slot="{ variation, showcasedProp }"
    v-model:props="componentProps"
    v-model:css-vars="componentCSSVars"
    :demo-code="demoCode"
    @reset="reset()"
>
    <LnxSpinner v-bind="{ ...props, ...{ [showcasedProp]: variation } }" />
</DemoContainer>

## Examples

```vue example
<div style="display: flex; align-items: center; gap: 16px">
  <LnxSpinner size="sm" />
  <LnxSpinner />
  <LnxSpinner size="lg" variant="primary" />
  <LnxSpinner :size="40" variant="success" />
  <span>Loading messages <LnxSpinner /></span>
</div>
```

<!--@api-->
