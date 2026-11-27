<script setup lang="ts">
import { computed } from 'vue';
import { useLnxConfig } from '../config';
import type { ButtonVariant } from '../button/types';
import type { ControlSize } from '../helpers';

const props = withDefaults(defineProps<{
	size?: ControlSize | number | string; /* sm, md, lg, a number in px or any CSS length. By default, as big as the text */
	variant?: ButtonVariant; /* Color of the palette. By default, the color of the text */
	label?: string; /* Read out by screen readers. Defaults to the `loading` text of createLnx. An empty string hides it from them */
}>(), {
	size: '1em',
	variant: undefined,
	label: undefined,
});

const config = useLnxConfig();
const SIZES: Record<string, string> = {
	sm: '16px',
	md: '24px',
	lg: '32px', 
};
const cssSize = computed(() => typeof props.size === 'number' ? `${props.size}px` : SIZES[props.size] ?? props.size);
const text = computed(() => props.label ?? config.texts.loading);
</script>

<template>
	<span
		class="lnx-spinner"
		:class="variant && `is-${variant}`"
		:style="{ '--lnx-spinner-size': cssSize }"
		:role="text ? 'status' : undefined"
		:aria-label="text || undefined"
		:aria-hidden="text ? undefined : 'true'"
	>
		<svg
			viewBox="0 0 24 24"
			aria-hidden="true"
		>
			<circle
				class="track"
				cx="12"
				cy="12"
				r="9.5"
			/>
			<circle
				class="arc"
				cx="12"
				cy="12"
				r="9.5"
			/>
		</svg>
	</span>
</template>

<style scoped lang="scss">
.lnx-spinner {
	--lnx-spinner-color: currentColor;
	--lnx-spinner-stroke: 2.5;

	display: inline-grid;
	flex-shrink: 0;
	width: var(--lnx-spinner-size);
	height: var(--lnx-spinner-size);
	color: var(--lnx-spinner-color);
	vertical-align: middle;

	@each $variant in primary, danger, success, info, warning {
		&.is-#{$variant} {
			--lnx-spinner-color: var(--lnx-color-#{$variant});
		}
	}

	&.is-grayscale {
		--lnx-spinner-color: var(--lnx-color-text-muted);
	}

	svg {
		width: 100%;
		height: 100%;
		animation: spin .8s linear infinite;
	}

	circle {
		fill: none;
		stroke: currentColor;
		stroke-width: var(--lnx-spinner-stroke);
	}

	.track {
		opacity: .25;
	}

	.arc {
		stroke-linecap: round;
		stroke-dasharray: 60;
		stroke-dashoffset: 45;
	}

	@media (prefers-reduced-motion: reduce) {
		svg {
			animation-duration: 2.4s;
		}
	}
}

@keyframes spin {
	to { transform: rotate(360deg); }
}
</style>
