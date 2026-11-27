<script setup lang="ts">
import { computed } from 'vue';
import { BUTTON_MODES, BUTTON_SHAPES, BUTTON_VARIANTS, LnxButton } from '../button';
import { LnxIcon } from '../icon';
import { useLnxConfig } from '../config';

const config = useLnxConfig();

const props = withDefaults(defineProps<{
	variant?: 'info' | 'success' | 'warning' | 'danger' | 'neutral'; /* Color and icon */
	title?: string; /* A bold line above the message */
	closable?: boolean; /* Shows a close button. Bind v-model:open to know when it's closed */
}>(), {
	variant: 'info',
	title: undefined, 
});

/* Whether the alert is shown. It's closed by its close button */
const open = defineModel<boolean>('open', { default: true });

const emit = defineEmits<{
	close: [] /* When the close button is clicked */
}>();

defineSlots<{
	default(): unknown; /* The message */
	title(): unknown; /* Title, instead of the `title` prop */
	icon(): unknown; /* Icon, instead of the one of the variant */
	action(): unknown; /* Buttons or links at the end, like 'Retry' */
}>();

const ICONS = {
	info: 'lucide:info',
	success: 'lucide:circle-check',
	warning: 'lucide:triangle-alert',
	danger: 'lucide:circle-alert',
	neutral: 'lucide:info',
};

// Problems interrupt screen readers; the rest is read when they're free
const role = computed(() => (props.variant === 'danger' || props.variant === 'warning' ? 'alert' : 'status'));

function close() {
	open.value = false;
	emit('close');
}
</script>

<template>
	<div
		v-if="open"
		class="lnx-alert"
		:class="`is-${variant}`"
		:role
	>
		<span
			class="icon"
			aria-hidden="true"
		>
			<slot name="icon">
				<LnxIcon
					:icon="ICONS[variant]"
					:size="18"
				/>
			</slot>
		</span>

		<div class="body">
			<strong
				v-if="title || $slots.title"
				class="title"
			>
				<slot name="title">{{ title }}</slot>
			</strong>
			<div
				v-if="$slots.default"
				class="message"
			>
				<slot />
			</div>
		</div>

		<div
			v-if="$slots.action"
			class="action"
		>
			<slot name="action" />
		</div>

		<LnxButton
			v-if="closable"
			class="close"
			:aria-label="config.texts.close"
			:variant="BUTTON_VARIANTS.GRAYSCALE"
			:mode="BUTTON_MODES.CLEAR"
			:shape="BUTTON_SHAPES.ICON"
			size="sm"
			@click="close()"
		>
			<LnxIcon icon="lucide:x" />
		</LnxButton>
	</div>
</template>

<style scoped lang="scss">
.lnx-alert {
	--lnx-alert-tone: var(--lnx-color-info);

	display: flex;
	align-items: flex-start;
	gap: var(--lnx-spacing-3);
	padding: var(--lnx-spacing-3) var(--lnx-spacing-4);
	border: 1px solid color-mix(in srgb, var(--lnx-alert-tone) 35%, transparent);
	border-radius: var(--lnx-alert-radius, var(--lnx-surface-radius));
	background: color-mix(in srgb, var(--lnx-alert-tone) 10%, var(--lnx-color-surface));
	color: var(--lnx-color-text);
	font-size: var(--lnx-font-size-small);

	@each $variant in danger, warning, success, info {
		&.is-#{$variant} {
			--lnx-alert-tone: var(--lnx-color-#{$variant});
		}
	}

	&.is-neutral {
		--lnx-alert-tone: var(--lnx-color-text-muted);
	}
}

.icon {
	display: inline-flex;
	align-items: center;
	height: 1lh;
	color: var(--lnx-alert-tone);
}

.body {
	flex: 1;
	min-width: 0;
	display: flex;
	flex-direction: column;
	gap: var(--lnx-spacing-1);
	text-wrap: pretty;
}

.title {
	font-weight: var(--lnx-font-weight-bold);
}

.action {
	display: flex;
	align-items: center;
	gap: var(--lnx-spacing-2);
	align-self: center;
}

.close {
	margin: calc(-1 * var(--lnx-spacing-1)) calc(-1 * var(--lnx-spacing-2)) 0 0;
	color: var(--lnx-color-text);
}
</style>
