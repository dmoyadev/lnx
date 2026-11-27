<script setup lang="ts">
import { computed, onMounted, useAttrs, useTemplateRef } from 'vue';
import { useLnxConfig } from '../config';

const modelValue = defineModel<string>();

const props = withDefaults(defineProps<{
	hasError?: boolean; /* Indicates if it should show the error slot */
	length?: number; /* Number of digits of the input */
	isLoading?: boolean; /* When loading, it is disabled and shows a different content */
}>(), { length: 6 });

const $slots = defineSlots<{
	default?(): unknown; /* The label of the input */
	helper?(): unknown; /* The helper message of the input */
	error?(): unknown; /* The error message of the input */
}>();

const _componentUID = Date.now().toString(36) + Math.random().toString(36).substring(2);

const $attrs = useAttrs();
const config = useLnxConfig();
const describedBy = computed(() => [
	$slots.helper ? `otp-helper-${_componentUID}` : undefined,
	!props.isLoading && props.hasError ? `otp-error-${_componentUID}` : undefined,
].filter(Boolean).join(' ') || undefined);
const isDisabled = computed(() => props.isLoading || !!('disabled' in $attrs && ($attrs.disabled || $attrs.disabled === '')));

const $inputs = useTemplateRef<HTMLInputElement[]>('$inputs');

function _setDigit(index: number, value: string) {
	$inputs.value![index].value = value;
	modelValue.value = $inputs.value!.map(input => input.value).join('');
}

function handleInput(event: Event, index: number) {
	const value = (event as InputEvent).data;

	if (!!value && /^[0-9]$/.test(value)) {
		_setDigit(index - 1, value);

		if (index < props.length) {
			$inputs.value![index].focus();
		}
	}
}

function handleDelete(index: number) {
	// If the current input has a value, clear it and stay
	const input = $inputs.value![index - 1];
	if(input.value !== '') {
		_setDigit(index - 1, '');
		if(index > 1) {
			$inputs.value![index - 1].focus();
		}
		return;
	}

	// If the current input is empty, move to the previous input and clear it
	if (index < 2) { return; }

	_setDigit(index - 2, '');
	$inputs.value![index - 2].focus();
}

function handlePaste(event: ClipboardEvent) {
	const pastedData = event.clipboardData?.getData('text/plain');
	if(!pastedData) { return; }

	const digits = pastedData.replace(/\D/g, '').slice(0, props.length).split('');
	digits.forEach((digit, index) => {
		_setDigit(index, digit);
	});

	// Focus the next empty input
	$inputs.value![Math.min(digits.length, props.length - 1)].focus();
}

function handleArrow(newFocusedIndex: number) {
	$inputs.value![newFocusedIndex - 1]?.focus();
}

onMounted(() => {
	// Initialize the inputs with the modelValue if it exists
	if (!modelValue.value) { return; }
	const digits = modelValue.value.toString().slice(0, props.length).split('');
	digits.forEach((digit, index) => {
		_setDigit(index, digit);
	});
});
</script>

<template>
	<div
		class="input-otp"
		:class="{ 'has-error': hasError }"
		@paste.prevent="handlePaste($event)"
	>
		<!-- Label of the group of digits, since each digit has its own name -->
		<span
			v-if="!!$slots.default"
			:id="`otp-label-${_componentUID}`"
			class="label"
		>
			<!-- @slot Label of the input -->
			<slot />
		</span>

		<div
			class="digits"
			role="group"
			:aria-labelledby="$slots.default ? `otp-label-${_componentUID}` : undefined"
			:aria-describedby="describedBy"
		>
			<!-- Hidden input for autofill, out of the tab order and of screen readers -->
			<input
				:id="`otp-${_componentUID}`"
				v-model="modelValue"
				autocomplete="one-time-code"
				type="text"
				inputmode="numeric"
				class="sr-only"
				tabindex="-1"
				aria-hidden="true"
			>

			<input
				v-for="index in props.length"
				:id="`otp-digit-${index}-${_componentUID}`"
				:key="index"
				ref="$inputs"
				:value="modelValue?.toString()[index - 1] || ''"
				type="number"
				inputmode="numeric"
				:autofocus="index === 1"
				step="1"
				min="0"
				max="9"
				required
				:disabled="isDisabled"
				:aria-label="`${config.texts.digit} ${index}`"
				:aria-invalid="hasError || undefined"
				@input="handleInput($event, index)"
				@keydown.delete="handleDelete(index)"
				@keydown.left.prevent="handleArrow(index - 1)"
				@keydown.right.prevent="handleArrow(index + 1)"
			>
		</div>

		<!-- Helper slot -->
		<p
			v-if="!!$slots.helper"
			:id="`otp-helper-${_componentUID}`"
			class="helper"
		>
			<slot name="helper" />
		</p>

		<!-- Error slot -->
		<p
			v-if="!isLoading && hasError"
			:id="`otp-error-${_componentUID}`"
			class="error"
		>
			<slot name="error" />
		</p>
	</div>
</template>

<style scoped lang="scss">
@use '../field';

.input-otp {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: var(--lnx-control-gap);

	&:has(input:read-only),
	&:has(input:disabled) {
		opacity: .5;
	}

	&.has-error .digits input {
		@include field.control-error;
	}

	.digits {
		display: flex;
		gap: var(--lnx-spacing-2);

		input {
			@include field.control;
			width: var(--lnx-input-otp-digit-size, calc(var(--lnx-control-height) * 1.5));
			height: var(--lnx-input-otp-digit-size, calc(var(--lnx-control-height) * 1.5));
			padding: 0;
			text-align: center;
			font-family: var(--lnx-font-family-mono), monospace;
			font-size: var(--lnx-font-size-bigger);

			&::-webkit-inner-spin-button {
				display: none;
			}
		}
	}

	.helper,
	.error {
		text-align: center;
	}
}
</style>
