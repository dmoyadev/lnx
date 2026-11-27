<script setup lang="ts">
import { computed, useId } from 'vue';
import { LnxIcon } from '../icon';
import { useLnxConfig } from '../config';
import type { ControlSize } from '../helpers';

const config = useLnxConfig();
const labelId = useId();

const props = withDefaults(defineProps<{
	removable?: boolean; /* Shows an × that emits `remove`. Backspace and Delete on a toggle chip do the same */
	size?: ControlSize; /* sm, md or lg */
	disabled?: boolean; /* Can't be selected nor removed */
}>(), { size: 'md' });

/* Whether the chip is selected. When bound, the chip is a toggle button, like a filter */
// default: undefined keeps it undefined when unbound, instead of the false of boolean props
const selected = defineModel<boolean | undefined>('selected', { default: undefined });

const emit = defineEmits<{
	remove: [] /* When the × is clicked, or Backspace or Delete are pressed on the chip */
}>();

defineSlots<{
	default(): unknown; /* Text of the chip */
	icon(): unknown; /* An icon before the text */
	avatar(): unknown; /* An avatar before the text, like for a person */
}>();

const isToggle = computed(() => selected.value !== undefined);

function remove() {
	if(props.removable && !props.disabled) {
		emit('remove');
	}
}
function onKeydown(event: KeyboardEvent) {
	if(event.key === 'Backspace' || event.key === 'Delete') {
		event.preventDefault();
		remove();
	}
}
</script>

<template>
	<span
		class="lnx-chip"
		:class="[`lnx-size-${size}`, { 'is-selected': selected, 'is-disabled': disabled, 'is-toggle': isToggle }]"
	>
		<component
			:is="isToggle ? 'button' : 'span'"
			class="body"
			:type="isToggle ? 'button' : undefined"
			:aria-pressed="isToggle ? selected : undefined"
			:disabled="isToggle && disabled ? true : undefined"
			@click="isToggle && !disabled && (selected = !selected)"
			@keydown="removable && onKeydown($event)"
		>
			<span
				v-if="$slots.avatar"
				class="avatar"
			><slot name="avatar" /></span>
			<slot name="icon" />
			<span
				:id="labelId"
				class="label"
			><slot /></span>
		</component>
		<button
			v-if="removable"
			type="button"
			class="remove"
			:disabled
			:aria-label="config.texts.remove"
			:aria-describedby="labelId"
			@click="remove()"
		>
			<LnxIcon
				icon="lucide:x"
				size="1.1em"
			/>
		</button>
	</span>
</template>

<style scoped lang="scss">
.lnx-chip {
	display: inline-flex;
	align-items: center;
	height: var(--lnx-control-height);
	max-width: 100%;
	border: var(--lnx-control-border-width) solid var(--lnx-color-border);
	border-radius: var(--lnx-chip-radius, var(--lnx-radius-5));
	background: var(--lnx-chip-bg, var(--lnx-color-surface));
	color: var(--lnx-color-text);
	font-size: var(--lnx-control-font-size);
	vertical-align: middle;
	transition: background .15s, border-color .15s, color .15s;

	&.is-selected {
		border-color: var(--lnx-color-primary-text);
		background: color-mix(in srgb, var(--lnx-color-primary) 14%, transparent);
	}

	&.is-disabled {
		opacity: .5;
	}

	&.is-toggle:not(.is-disabled):hover {
		background: var(--lnx-color-gray-bg);
	}

	&.is-toggle.is-selected:not(.is-disabled):hover {
		background: color-mix(in srgb, var(--lnx-color-primary) 22%, transparent);
	}
}

.body {
	display: inline-flex;
	align-items: center;
	gap: var(--lnx-spacing-1);
	min-width: 0;
	height: 100%;
	padding: 0 var(--lnx-control-padding-x);
	border: none;
	border-radius: inherit;
	background: none;
	color: inherit;
	font: inherit;

	&:is(button) {
		cursor: pointer;
	}

	&:disabled {
		cursor: default;
	}

	&:focus-visible {
		outline: 2px solid var(--lnx-color-focus);
		outline-offset: 1px;
	}

	&:has(.avatar) {
		padding-left: 2px;
	}
}

.avatar {
	display: inline-flex;
	--lnx-avatar-size: calc(var(--lnx-control-height) - 6px);
}

.label {
	overflow: hidden;
	text-overflow: ellipsis;
	white-space: nowrap;
}

.remove {
	display: inline-grid;
	place-items: center;
	margin: 0 4px 0 calc(-1 * var(--lnx-spacing-1));
	padding: 2px;
	border: none;
	border-radius: var(--lnx-radius-circle);
	background: none;
	color: var(--lnx-color-text-muted);
	cursor: pointer;

	&:hover:not(:disabled) {
		background: var(--lnx-color-gray-bg-accent);
		color: var(--lnx-color-text);
	}

	&:disabled {
		cursor: default;
	}
}
</style>
