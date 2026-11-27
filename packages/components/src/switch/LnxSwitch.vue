<script setup lang="ts">
import { computed, ref, useAttrs, useId, useSlots } from 'vue';
import { LnxSpinner } from '../spinner';
import { SWITCH_LABEL_POSITIONS, SwitchLabelPosition } from './types';

const props = withDefaults(defineProps<{
	isLoading?: boolean; /* When loading, it is disabled and the thumb shows a spinner */
	labelPosition?: SwitchLabelPosition; /* The label before the switch, with the switch at the end of the row as in settings, or after it */
	hasError?: boolean; /* Indicates if it should show the error slot */
	customValidity?: string; /* The error message of the switch. It is the default value for the `error` slot */
}>(), {
	customValidity: undefined,
	labelPosition: SWITCH_LABEL_POSITIONS.END,
});

defineSlots<{
	default(): unknown; /* The label of the switch */
	helper(): unknown; /* The helper message of the switch */
	error(): unknown; /* The error message of the switch */
}>();

/* Whether the switch is on */
const model = defineModel<boolean>();

// $attrs go to the <input>; only class and style stay on the wrapper
defineOptions({ inheritAttrs: false });

const $attrs = useAttrs();
const $slots = useSlots();
const id = useId();
const helperId = `${id}-helper`;
const errorId = `${id}-error`;
// While loading it keeps the focus: it's only marked as disabled and its clicks are stopped
const isDisabled = computed(() => !!('disabled' in $attrs && ($attrs.disabled || $attrs.disabled === '')));
const showError = computed(() => !props.isLoading && props.hasError);
// The consumer's own aria-describedby is kept, and the helper and error are added to it
const describedBy = computed(() => [
	$attrs['aria-describedby'],
	$slots.helper ? helperId : undefined,
	showError.value ? errorId : undefined,
].filter(Boolean).join(' ') || undefined);
const inputAttrs = computed(() => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { class: _class, style, ...rest } = $attrs;
	return rest;
});

const $input = ref<HTMLInputElement>();
defineExpose({ $input });
</script>

<template>
	<div
		class="lnx-switch"
		:class="[$attrs.class, `is-label-${labelPosition}`]"
		:style="$attrs.style"
	>
		<label :class="{ 'has-error': hasError }">
			<span class="track">
				<input
					v-bind="inputAttrs"
					:id="($attrs.id as string) || id"
					ref="$input"
					v-model="model"
					type="checkbox"
					role="switch"
					:disabled="isDisabled"
					:aria-disabled="isLoading || undefined"
					:aria-busy="isLoading || undefined"
					:aria-labelledby="$slots.default ? `${id}-label` : undefined"
					:aria-invalid="hasError || undefined"
					:aria-describedby="describedBy"
					@click="isLoading && $event.preventDefault()"
				>
				<span class="thumb">
					<LnxSpinner
						v-if="isLoading"
						size="70%"
					/>
				</span>
			</span>
			<span
				v-if="!!$slots.default"
				:id="`${id}-label`"
				class="text"
			>
				<slot />
			</span>
		</label>

		<p
			v-if="!!$slots.helper"
			:id="helperId"
			class="helper"
		>
			<slot name="helper" />
		</p>

		<p
			v-if="showError"
			:id="errorId"
			class="error"
		>
			<slot name="error">
				{{ customValidity }}
			</slot>
		</p>
	</div>
</template>

<style scoped lang="scss">
@use '../field';

.lnx-switch {
	--lnx-switch-height: calc(var(--lnx-control-height) * .6);
	--lnx-switch-thumb: calc(var(--lnx-switch-height) - 4px);

	display: flex;
	flex-direction: column;
	gap: var(--lnx-control-gap);

	label {
		display: inline-flex;
		align-items: flex-start;
		gap: var(--lnx-spacing-2);
		font-size: var(--lnx-control-font-size);
		line-height: 1.4;
		cursor: pointer;

		&:has(input:disabled) {
			cursor: default;
		}

		&:has(input:disabled:not([aria-busy])) {
			opacity: .5;
		}

		&.has-error {
			.text {
				color: var(--lnx-color-danger-text);
			}

			input:not(:checked) {
				outline: var(--lnx-control-border-width) solid var(--lnx-color-danger);
			}
		}
	}

	/* The label first and the switch at the end of the row, as in a list of settings */
	&.is-label-start label {
		flex-direction: row-reverse;
		justify-content: space-between;
	}

	/* As tall as a line of the label, or the switch if taller, so it sits on the first line when the label wraps */
	.track {
		position: relative;
		min-height: 1lh;
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}

	input {
		width: calc(var(--lnx-switch-height) * 1.75);
		height: var(--lnx-switch-height);
		margin: 0;
		border: none;
		border-radius: var(--lnx-radius-5);
		background: var(--lnx-color-border-strong);
		appearance: none;
		cursor: inherit;
		transition: background .2s;

		&:checked {
			background: var(--lnx-color-primary-text);
		}

		&:focus-visible {
			outline: 2px solid var(--lnx-color-focus);
			outline-offset: 2px;
		}
	}

	.thumb {
		position: absolute;
		left: 2px;
		width: var(--lnx-switch-thumb);
		height: var(--lnx-switch-thumb);
		display: grid;
		place-items: center;
		border-radius: var(--lnx-radius-circle);
		background: var(--lnx-color-surface);
		color: var(--lnx-color-text);
		box-shadow: var(--lnx-elevation-1);
		pointer-events: none;
		transition: translate .2s ease;
	}

	input:checked + .thumb {
		translate: calc(var(--lnx-switch-height) * .75) 0;
	}
}

@media (prefers-reduced-motion: reduce) {
	.lnx-switch :is(input, .thumb) {
		transition: none;
	}
}
</style>
