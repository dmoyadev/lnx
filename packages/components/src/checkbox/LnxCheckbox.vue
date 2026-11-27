<script setup lang="ts" generic="T">
import { computed, ref, useAttrs, useId, useSlots, watchPostEffect } from 'vue';
import { LnxIcon } from '../icon';
import { LnxSpinner } from '../spinner';

const props = defineProps<{
	isLoading?: boolean; /* When loading, it is disabled and shows a spinner in the box */
	hasError?: boolean; /* Indicates if it should show the error slot */
	customValidity?: string; /* The error message of the checkbox. It is the default value for the `error` slot */
	indeterminate?: boolean; /* Shows a dash instead of a check, for a group partly checked. It's read out as "mixed" */
}>();

defineSlots<{
	default(): unknown; /* The label of the checkbox */
	helper(): unknown; /* The helper message of the checkbox */
	error(): unknown; /* The error message of the checkbox */
}>();

/* A boolean, or an array to add and remove the `value` of the checkbox, like a native one */
const model = defineModel<boolean | T[]>();

// $attrs go to the <input>; only class and style stay on the wrapper
defineOptions({ inheritAttrs: false });

const $attrs = useAttrs();
const $slots = useSlots();
const id = useId();
const helperId = `${id}-helper`;
const errorId = `${id}-error`;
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
// While loading it keeps the focus: it's only marked as disabled and its clicks are stopped
const isDisabled = computed(() => !!('disabled' in $attrs && ($attrs.disabled || $attrs.disabled === '')));

const $input = ref<HTMLInputElement>();
defineExpose({ $input });
watchPostEffect(() => {
	$input.value?.setCustomValidity((props.hasError && props.customValidity) ? props.customValidity : '');
});
</script>

<template>
	<div
		class="lnx-checkbox"
		:class="$attrs.class"
		:style="$attrs.style"
	>
		<label :class="{ 'has-error': hasError }">
			<span class="box">
				<input
					v-bind="inputAttrs"
					:id="($attrs.id as string) || id"
					ref="$input"
					v-model="model"
					type="checkbox"
					:indeterminate
					:disabled="isDisabled"
					:aria-disabled="isLoading || undefined"
					:aria-busy="isLoading || undefined"
					:aria-labelledby="$slots.default ? `${id}-label` : undefined"
					:aria-invalid="hasError || undefined"
					:aria-describedby="describedBy"
					@click="isLoading && $event.preventDefault()"
				>
				<LnxSpinner
					v-if="isLoading"
					class="check is-loading"
					size="var(--lnx-checkbox-check-size)"
				/>
				<LnxIcon
					v-else
					class="check"
					:icon="indeterminate ? 'lucide:minus' : 'lucide:check'"
					size="var(--lnx-checkbox-check-size)"
				/>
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

.lnx-checkbox {
	--lnx-checkbox-size: calc(var(--lnx-control-height) * .64); /* 18px with the default control height */
	--lnx-checkbox-check-size: calc(var(--lnx-checkbox-size) * .67);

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
			opacity: .5;
			cursor: default;
		}

		&.has-error {
			.text {
				color: var(--lnx-color-danger-text);
			}

			input {
				border-color: var(--lnx-color-danger-text);
			}
		}
	}

	/* As tall as a line of the label, so the box sits on the first line when the label wraps */
	.box {
		position: relative;
		height: 1lh;
		display: inline-flex;
		align-items: center;
		flex-shrink: 0;
	}

	input {
		width: var(--lnx-checkbox-size);
		height: var(--lnx-checkbox-size);
		margin: 0;
		border: var(--lnx-control-border-width) solid var(--lnx-color-border-strong);
		border-radius: var(--lnx-radius-2);
		background: transparent;
		appearance: none;
		cursor: inherit;
		transition: background .15s, border-color .15s;

		&:checked,
		&:indeterminate {
			border-color: var(--lnx-color-primary-text);
			background: var(--lnx-color-primary-text);
		}

		&:focus-visible {
			outline: 2px solid var(--lnx-color-focus);
			outline-offset: 1px;
		}
	}

	.check {
		position: absolute;
		inset: 0;
		margin: auto;
		width: var(--lnx-checkbox-check-size);
		height: var(--lnx-checkbox-check-size);
		color: var(--lnx-color-surface);
		opacity: 0;
		pointer-events: none;
		transition: opacity .15s;
	}

	input:is(:checked, :indeterminate) + .check {
		opacity: 1;
	}

	/* The spinner shows on an empty box too */
	.check.is-loading {
		opacity: 1;
	}

	input:not(:checked, :indeterminate) + .check.is-loading {
		color: var(--lnx-color-text);
	}
}
</style>
