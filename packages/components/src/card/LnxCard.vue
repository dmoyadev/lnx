<script setup lang="ts">
import { computed } from 'vue';

const props = withDefaults(defineProps<{
	surface?: 'flat' | 'elevated' | 'glass' | 'sunk'; /* A bordered surface, one with a shadow, a translucent blurred one, or one sunk into the page */
	padding?: 'none' | 'sm' | 'md' | 'lg'; /* Space inside. Fine-tune it with --lnx-card-padding */
	radius?: 'none' | 'sm' | 'md' | 'lg'; /* Roundness of the corners. Fine-tune it with --lnx-card-radius */
	interactive?: boolean; /* Reacts to hover and focus, for a card that is clicked as a whole. Without `as`, it's reached with Tab and Enter clicks it */
	as?: string; /* The HTML tag, like 'article', 'section', 'a' or 'button' */
}>(), {
	surface: 'flat',
	padding: 'md',
	radius: 'md',
	as: 'div', 
});

defineSlots<{
	default(): unknown; /* Content of the card */
	header(): unknown; /* Top of the card, instead of the title and subtitle */
	title(): unknown; /* Title in the header */
	subtitle(): unknown; /* Secondary text under the title */
	footer(): unknown; /* Bottom of the card, usually actions */
}>();

// A div made clickable needs to be reachable and pressable with the keyboard
const isFakeButton = computed(() => props.interactive && !['a', 'button'].includes(props.as));
function onKeydown(event: KeyboardEvent) {
	if(isFakeButton.value && event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
		event.preventDefault();
		(event.currentTarget as HTMLElement).click();
	}
}
</script>

<template>
	<component
		:is="as"
		class="lnx-card"
		:class="[`is-${surface}`, `padding-${padding}`, `radius-${radius}`, { 'is-interactive': interactive }]"
		:tabindex="isFakeButton ? 0 : undefined"
		:role="isFakeButton ? 'button' : undefined"
		@keydown="onKeydown"
	>
		<header
			v-if="$slots.header || $slots.title || $slots.subtitle"
			class="header"
		>
			<slot name="header">
				<div
					v-if="$slots.title"
					class="title"
				>
					<slot name="title" />
				</div>
				<div
					v-if="$slots.subtitle"
					class="subtitle"
				>
					<slot name="subtitle" />
				</div>
			</slot>
		</header>

		<slot />

		<footer
			v-if="$slots.footer"
			class="footer"
		>
			<slot name="footer" />
		</footer>
	</component>
</template>

<style scoped lang="scss">
.lnx-card {
	--lnx-card-padding: var(--lnx-spacing-4);
	--lnx-card-radius: var(--lnx-surface-radius);

	display: flex;
	flex-direction: column;
	gap: var(--lnx-spacing-3);
	min-width: 0;
	padding: var(--lnx-card-padding);
	border: 1px solid var(--lnx-card-border-color, var(--lnx-color-border));
	border-radius: var(--lnx-card-radius);
	background: var(--lnx-card-bg, var(--lnx-color-surface));
	color: var(--lnx-color-text);
	text-align: start;
	text-decoration: none;
	font: inherit;

	&.padding-none { --lnx-card-padding: 0; }
	&.padding-sm { --lnx-card-padding: var(--lnx-spacing-2); }
	&.padding-lg { --lnx-card-padding: var(--lnx-spacing-6); }

	&.radius-none { --lnx-card-radius: 0; }
	&.radius-sm { --lnx-card-radius: var(--lnx-radius-2); }
	&.radius-lg { --lnx-card-radius: var(--lnx-radius-4); }

	&.is-elevated {
		border-color: transparent;
		box-shadow: var(--lnx-elevation-2);
	}

	&.is-glass {
		border-color: color-mix(in srgb, var(--lnx-color-border) 60%, transparent);
		background: var(--lnx-card-bg, color-mix(in srgb, var(--lnx-color-surface) 65%, transparent));
		backdrop-filter: blur(12px) saturate(1.4);
	}

	&.is-sunk {
		border-color: transparent;
		background: var(--lnx-card-bg, var(--lnx-color-surface-sunk));
	}

	&.is-interactive {
		cursor: pointer;
		transition: border-color .15s, box-shadow .15s, translate .15s;

		&:hover {
			border-color: var(--lnx-color-text-muted);
		}

		&.is-elevated:hover {
			border-color: transparent;
			box-shadow: var(--lnx-elevation-3);
		}

		&:focus-visible {
			outline: 2px solid var(--lnx-color-primary);
			outline-offset: 2px;
		}

		&:active {
			translate: 0 1px;
		}
	}
}

.header {
	display: flex;
	flex-direction: column;
	gap: var(--lnx-spacing-1);
}

.title {
	font-size: var(--lnx-font-size-big);
	font-weight: var(--lnx-font-weight-bold);
	line-height: var(--lnx-line-height-big);
}

.subtitle {
	color: var(--lnx-color-text-muted);
	font-size: var(--lnx-font-size-small);
}

.footer {
	display: flex;
	align-items: center;
	justify-content: flex-end;
	gap: var(--lnx-spacing-2);
	margin-top: auto;
}

@media (prefers-reduced-motion: reduce) {
	.lnx-card.is-interactive {
		transition: none;

		&:active {
			translate: none;
		}
	}
}
</style>
