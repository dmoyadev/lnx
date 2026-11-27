<script setup lang="ts">
import { computed, useId } from 'vue';
import { BUTTON_VARIANTS, type ButtonVariant } from '../button/types';
import type { ControlSize } from '../helpers';

const props = withDefaults(defineProps<{
	value?: number; /* How much is done, from 0 to `max`. Without it, the bar is indeterminate */
	max?: number; /* The value when it's complete */
	indeterminate?: boolean; /* A bar that moves without a value, for work of unknown length */
	variant?: ButtonVariant; /* Color of the bar */
	size?: ControlSize; /* Thickness of the bar: sm, md or lg */
	label?: string; /* What is in progress. Shown above the bar and read by screen readers */
	showValue?: boolean; /* Shows the percentage next to the label */
}>(), {
	value: undefined,
	max: 100,
	variant: BUTTON_VARIANTS.PRIMARY,
	size: 'md',
	label: undefined, 
});

defineSlots<{
	label(): unknown; /* Label, instead of the `label` prop */
}>();

const id = useId();
const isIndeterminate = computed(() => props.indeterminate || props.value === undefined);
const percent = computed(() => (isIndeterminate.value ? 0 : Math.min(100, Math.max(0, (props.value! / props.max) * 100))));
</script>

<template>
	<div
		class="lnx-progress"
		:class="[`is-${variant}`, `is-${size}`, { 'is-indeterminate': isIndeterminate }]"
	>
		<div
			v-if="label || $slots.label || (showValue && !isIndeterminate)"
			class="header"
		>
			<span :id="`${id}-label`">
				<slot name="label">{{ label }}</slot>
			</span>
			<span
				v-if="showValue && !isIndeterminate"
				class="value"
				aria-hidden="true"
			>{{ Math.round(percent) }}%</span>
		</div>
		<div
			class="track"
			role="progressbar"
			aria-valuemin="0"
			:aria-valuemax="max"
			:aria-valuenow="isIndeterminate ? undefined : value"
			:aria-labelledby="label || $slots.label ? `${id}-label` : undefined"
			:aria-busy="isIndeterminate || undefined"
		>
			<div
				class="bar"
				:style="isIndeterminate ? undefined : { width: `${percent}%` }"
			/>
		</div>
	</div>
</template>

<style scoped lang="scss">
.lnx-progress {
	--lnx-progress-tone: var(--lnx-color-primary-text);
	--lnx-progress-height: 6px;

	display: flex;
	flex-direction: column;
	gap: var(--lnx-spacing-1);
	width: 100%;

	@each $variant in danger, warning, success, info {
		&.is-#{$variant} {
			--lnx-progress-tone: var(--lnx-color-#{$variant}-text);
		}
	}

	&.is-grayscale { --lnx-progress-tone: var(--lnx-color-text); }
	&.is-sm { --lnx-progress-height: 4px; }
	&.is-lg { --lnx-progress-height: 10px; }
}

.header {
	display: flex;
	justify-content: space-between;
	gap: var(--lnx-spacing-2);
	font-size: var(--lnx-font-size-small);
}

.value {
	color: var(--lnx-color-text-muted);
	font-variant-numeric: tabular-nums;
}

.track {
	position: relative;
	overflow: hidden;
	height: var(--lnx-progress-height);
	border-radius: var(--lnx-radius-5);
	background: var(--lnx-progress-track, var(--lnx-color-gray-bg));
}

.bar {
	height: 100%;
	border-radius: inherit;
	background: var(--lnx-progress-tone);
	transition: width .3s ease;

	.is-indeterminate & {
		position: absolute;
		width: 40%;
		animation: lnx-progress-indeterminate 1.4s ease-in-out infinite;
	}
}

@keyframes lnx-progress-indeterminate {
	from { translate: -100% 0; }
	to { translate: 250% 0; }
}

@media (prefers-reduced-motion: reduce) {
	.bar {
		transition: none;

		.is-indeterminate & {
			animation-duration: 3s;
		}
	}
}
</style>
