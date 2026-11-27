<script setup lang="ts">
withDefaults(defineProps<{
	orientation?: 'horizontal' | 'vertical'; /* A line across, or one between elements in a row */
	subtle?: boolean; /* A fainter line */
}>(), { orientation: 'horizontal' });

defineSlots<{
	default(): unknown; /* A label in the middle of the line, like 'or' */
}>();
</script>

<template>
	<div
		class="lnx-divider"
		:class="[`is-${orientation}`, { 'is-subtle': subtle, 'has-label': $slots.default }]"
		:role="$slots.default ? undefined : 'separator'"
		:aria-orientation="$slots.default ? undefined : orientation"
	>
		<span
			v-if="$slots.default"
			class="label"
		><slot /></span>
	</div>
</template>

<style scoped lang="scss">
.lnx-divider {
	--lnx-divider-line: var(--lnx-color-border);

	display: flex;
	align-items: center;
	gap: var(--lnx-spacing-3);
	color: var(--lnx-color-text-muted);
	font-size: var(--lnx-font-size-legal);

	&.is-subtle {
		--lnx-divider-line: var(--lnx-color-divider);
	}

	&::before,
	&::after {
		content: '';
		flex: 1;
		background: var(--lnx-divider-line);
	}

	&.is-horizontal {
		width: 100%;
		margin-block: var(--lnx-divider-spacing, var(--lnx-spacing-3));

		&::before,
		&::after {
			height: 1px;
		}

		&:not(.has-label)::after {
			display: none;
		}
	}

	&.is-vertical {
		flex-direction: column;
		align-self: stretch;
		min-height: 1em;
		margin-inline: var(--lnx-divider-spacing, var(--lnx-spacing-2));

		&::before,
		&::after {
			width: 1px;
		}

		&:not(.has-label)::after {
			display: none;
		}
	}
}

.label {
	white-space: nowrap;
}
</style>
