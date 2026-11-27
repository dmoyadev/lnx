<script setup lang="ts">
import { computed } from 'vue';
import { isMac, shortcutKeys } from './shortcuts';

const props = withDefaults(defineProps<{
	combo?: string; /* Keys joined with '+', and a space for sequences: 'mod+enter', 'n', 'g i'. mod is ⌘ on Mac and Ctrl elsewhere */
	size?: 'xs' | 'sm' | 'md' | 'lg'; /* Size of the keys */
}>(), {
	combo: '',
	size: 'sm', 
});

defineSlots<{
	default(): unknown; /* A key of your own instead of the combo, like an icon or a word */
}>();

const keys = computed(() => shortcutKeys(props.combo));
/* What screen readers say instead of the symbols, like 'Command+z' */
const spoken = computed(() => props.combo.replace(/\bmod\b/gi, isMac ? 'Command' : 'Ctrl'));
</script>

<template>
	<!-- A visual hint: what the shortcut does is already in the name of the button next to it -->
	<span
		class="lnx-kbd"
		:class="`is-${size}`"
	>
		<kbd v-if="$slots.default"><slot /></kbd>
		<span
			v-if="combo"
			class="sr-only"
		>{{ spoken }}</span>
		<kbd
			v-for="(key, index) in keys"
			:key="index"
			aria-hidden="true"
		>{{ key }}</kbd>
	</span>
</template>

<style lang="scss">
.lnx-kbd {
	display: inline-flex;
	gap: 2px;
	vertical-align: middle;

	kbd {
		min-width: 1.6em;
		height: 1.6em;
		padding: 0 .35em;
		display: inline-grid;
		place-items: center;
		border: 1px solid color-mix(in srgb, currentColor 22%, transparent);
		border-bottom-width: 2px;
		border-radius: var(--lnx-radius-2);
		background: color-mix(in srgb, currentColor 6%, transparent);
		color: inherit;
		font: var(--lnx-font-weight-bold) var(--lnx-kbd-font-size, 11px) / 1 var(--lnx-font-family-mono);
		font-variant-numeric: tabular-nums;
	}

	&.is-xs { --lnx-kbd-font-size: 10px; }
	&.is-md { --lnx-kbd-font-size: 12px; }
	&.is-lg { --lnx-kbd-font-size: 14px; }

	:is(button, a) & {
		opacity: .55;
		transition: opacity .15s ease;
	}

	:is(button, a):is(:hover, :focus-visible) & {
		opacity: 1;
	}

	/* Touch screens have no keyboard */
	@media (hover: none) {
		display: none;
	}
}
</style>
