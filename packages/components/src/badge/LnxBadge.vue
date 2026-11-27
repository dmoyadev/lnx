<script setup lang="ts">
import { BUTTON_VARIANTS, type ButtonVariant } from '../button/types';
import type { ControlSize } from '../helpers';

withDefaults(defineProps<{
	variant?: ButtonVariant; /* Color of the badge. Grayscale is the neutral one */
	mode?: 'soft' | 'solid' | 'outline'; /* A tinted background, a filled one, or only a border */
	size?: ControlSize; /* sm, md or lg */
	dot?: boolean; /* A dot before the text, or only the dot when there is no text, like a status */
}>(), {
	variant: BUTTON_VARIANTS.GRAYSCALE,
	mode: 'soft',
	size: 'md', 
});

defineSlots<{
	default(): unknown; /* Text of the badge */
	icon(): unknown; /* An icon before the text */
}>();
</script>

<template>
	<span
		class="lnx-badge"
		:class="[`is-${variant}`, `is-${mode}`, `is-${size}`, { 'is-only-dot': dot && !$slots.default && !$slots.icon }]"
	>
		<span
			v-if="dot"
			class="dot"
			aria-hidden="true"
		/>
		<slot name="icon" />
		<slot />
	</span>
</template>

<style scoped lang="scss">
.lnx-badge {
	--lnx-badge-tone: var(--lnx-color-text-muted);
	--lnx-badge-tone-accent: var(--lnx-color-bg);
	--lnx-badge-height: 20px;

	display: inline-flex;
	align-items: center;
	gap: .35em;
	height: var(--lnx-badge-height);
	padding: 0 .55em;
	border: 1px solid transparent;
	border-radius: var(--lnx-badge-radius, var(--lnx-radius-5));
	font-size: var(--lnx-font-size-legal);
	font-weight: var(--lnx-font-weight-bold);
	line-height: 1;
	white-space: nowrap;
	vertical-align: middle;
	font-variant-numeric: tabular-nums;

	@each $variant in primary, danger, warning, success, info {
		&.is-#{$variant} {
			--lnx-badge-tone: var(--lnx-color-#{$variant});
			--lnx-badge-tone-accent: var(--lnx-color-#{$variant}-accent);
			--lnx-badge-text: var(--lnx-color-#{$variant}-text);
		}
	}

	&.is-soft {
		background: color-mix(in srgb, var(--lnx-badge-tone) 16%, transparent);
		color: var(--lnx-badge-text, var(--lnx-badge-tone));
	}

	&.is-solid {
		background: var(--lnx-badge-tone);
		color: var(--lnx-badge-tone-accent);
	}

	&.is-outline {
		border-color: color-mix(in srgb, var(--lnx-badge-tone) 50%, transparent);
		color: var(--lnx-badge-text, var(--lnx-badge-tone));
	}

	&.is-sm { --lnx-badge-height: 16px; font-size: 10px; }
	&.is-lg { --lnx-badge-height: 24px; font-size: var(--lnx-font-size-small); }

	.dot {
		width: .5em;
		height: .5em;
		flex-shrink: 0;
		border-radius: var(--lnx-radius-circle);
		background: currentColor;
	}

	&.is-solid .dot {
		background: var(--lnx-badge-tone-accent);
	}

	&.is-only-dot {
		padding: 0;
		height: auto;
		border: none;
		background: none;

		.dot {
			width: calc(var(--lnx-badge-height) / 2.5);
			height: calc(var(--lnx-badge-height) / 2.5);
			background: var(--lnx-badge-tone);
		}
	}

	:deep(iconify-icon) {
		font-size: 1.2em;
	}
}
</style>
