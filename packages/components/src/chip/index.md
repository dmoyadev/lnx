---
category: Forms
---

<script setup lang="ts">
import { ref } from 'vue';
import { LnxChip } from '.';
import { LnxAvatar } from '../avatar';

const filters = ref({ open: true, mine: false, urgent: false });
const people = ref(['Ana López', 'Marc Puig', 'Laia Vidal']);
</script>

# Chip

A compact value that can be selected, like a filter, or removed, like a tag or a recipient.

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

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `v-model:selected` | `boolean` | — | Whether it's selected. When bound, the chip is a toggle button |
| `removable` | `boolean` | `false` | Shows an × that emits `remove` |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size |
| `disabled` | `boolean` | `false` | Can't be selected nor removed |

Slots: `default` (the text), `icon` and `avatar` (before the text). Events: `remove`.
