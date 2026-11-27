---
category: Elements
---

<script setup lang="ts">
import { LnxCard } from '.';
import { LnxButton } from '../button';
</script>

# Card

A surface that groups related content, with an optional header and footer. It's also exported as `LnxBox`.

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

## Props
| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface` | `'flat' \| 'elevated' \| 'glass' \| 'sunk'` | `'flat'` | Look of the surface |
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Space inside. Fine-tune it with `--lnx-card-padding` |
| `radius` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Roundness of the corners. Fine-tune it with `--lnx-card-radius` |
| `interactive` | `boolean` | `false` | Reacts to hover and focus, for a card clicked as a whole |
| `as` | `string` | `'div'` | The HTML tag, like `'article'`, `'a'` or `'button'` |

Slots: `default`, `header` (instead of the title and subtitle), `title`, `subtitle` and `footer`.
