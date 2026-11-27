<script setup lang="ts" generic="T, O extends RadioGroupOption<T> = RadioGroupOption<T>">
import { computed, useId, useSlots } from 'vue';
import { LnxIcon } from '../icon';
import { RADIO_GROUP_MODES } from './types';
import type { RadioGroupMode, RadioGroupOption, RadioGroupOrientation } from './types';
import type { ControlSize } from '../helpers';

const props = withDefaults(defineProps<{
	options: O[]; /* The options to pick from. They can have extra properties, which reach the `option` slot typed */
	mode?: RadioGroupMode; /* Pills that wrap, a joined block for 2 to 4 options, or classic radios in a column */
	orientation?: RadioGroupOrientation; /* Options in a row or in a column. By default, a column only in list mode */
	multiple?: boolean; /* Checkboxes instead of radios: several can be picked and v-model is an array */
	name?: string; /* Name of the inputs in a form. By default, a unique one, so the arrows move between the options */
	hideLegend?: boolean; /* Hides the legend, the default slot, but screen readers still read it */
	isBlock?: boolean; /* Takes the whole width of its container */
	required?: boolean; /* A radio must be picked to submit the form */
	size?: ControlSize; /* Height of the chips and segments: sm, md or lg. Same as the lnx-size-* classes */
	hasError?: boolean; /* Indicates if it should show the error slot */
	customValidity?: string; /* The error message of the group. It is the default value for the `error` slot */
}>(), {
	mode: RADIO_GROUP_MODES.CHIPS,
	orientation: undefined,
	name: undefined,
	size: undefined,
	customValidity: undefined,
});

defineSlots<{
	default(): unknown; /* The legend of the group: what the options answer */
	option(props: { option: O; checked: boolean }): unknown; /* Content of each option, instead of its icon and label */
	helper(): unknown; /* The helper message of the group */
	error(): unknown; /* The error message of the group */
}>();

/* The value of the picked option, or the values of the picked ones with `multiple` */
const model = defineModel<T | T[]>();

const $slots = useSlots();
const fallbackName = useId();
const helperId = `${fallbackName}-helper`;
const errorId = `${fallbackName}-error`;
const describedBy = computed(() => [
	$slots.helper ? helperId : undefined,
	props.hasError ? errorId : undefined,
].filter(Boolean).join(' ') || undefined);
const isVertical = computed(() => (props.orientation ?? (props.mode === RADIO_GROUP_MODES.LIST ? 'vertical' : 'horizontal')) === 'vertical');

function isChecked(option: O) {
	return props.multiple && Array.isArray(model.value) ? model.value.includes(option.value) : model.value === option.value;
}
</script>

<template>
	<fieldset
		class="lnx-radio-group"
		:class="[`radio-group-mode-${mode}`, size && `lnx-size-${size}`, { 'is-block': isBlock, 'is-vertical': isVertical, 'has-error': hasError }]"
		:aria-describedby="describedBy"
	>
		<legend
			v-if="!!$slots.default"
			:class="{ 'is-hidden': hideLegend }"
		>
			<slot />
		</legend>

		<div class="options">
			<label
				v-for="option in options"
				:key="String(option.value)"
				class="option"
				:class="{ 'is-checked': isChecked(option), 'has-description': !!option.description }"
			>
				<input
					v-model="model"
					:type="multiple ? 'checkbox' : 'radio'"
					:name="name ?? fallbackName"
					:value="option.value"
					:disabled="option.disabled"
					:required="required && !multiple"
					:aria-invalid="hasError || undefined"
				>
				<slot
					name="option"
					:option
					:checked="isChecked(option)"
				>
					<LnxIcon
						v-if="option.icon"
						:icon="option.icon"
						:size="16"
					/>
					<span class="option-text">
						<span>{{ option.label }}</span>
						<small
							v-if="option.description"
							class="option-description"
						>{{ option.description }}</small>
					</span>
				</slot>
			</label>
		</div>

		<p
			v-if="!!$slots.helper"
			:id="helperId"
			class="helper"
		>
			<slot name="helper" />
		</p>

		<p
			v-if="hasError"
			:id="errorId"
			class="error"
		>
			<slot name="error">
				{{ customValidity }}
			</slot>
		</p>
	</fieldset>
</template>

<style scoped lang="scss">
@use '../field';

.lnx-radio-group {
	min-width: 0;
	margin: 0;
	padding: 0;
	border: none;
	display: flex;
	flex-direction: column;
	gap: var(--lnx-control-gap);

	&:disabled {
		opacity: .5;
	}

	legend {
		padding: 0;
		margin-bottom: var(--lnx-control-gap);
		font-size: var(--lnx-font-size-small);

		&.is-hidden {
			position: absolute;
			width: 1px;
			height: 1px;
			overflow: hidden;
			clip-path: inset(50%);
			white-space: nowrap;
		}
	}

	.options {
		display: flex;
		flex-wrap: wrap;
		gap: var(--lnx-spacing-2);
	}

	&.is-vertical .options {
		flex-direction: column;
		align-items: flex-start;
	}

	&.is-vertical.is-block .options {
		align-items: stretch;
	}

	.option-text {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.option-description {
		color: var(--lnx-color-text-muted);
		font-size: var(--lnx-font-size-legal);
		white-space: normal;
	}

	.is-checked .option-description {
		color: inherit;
		opacity: .8;
	}

	&.has-error legend {
		color: var(--lnx-color-danger-text);
	}

	.option {
		display: inline-flex;
		align-items: center;
		gap: var(--lnx-spacing-1);
		font-size: var(--lnx-control-font-size);
		cursor: pointer;

		&:has(input:disabled) {
			opacity: .5;
			cursor: default;
		}
	}

	/* Chips and segmented: the input is hidden but still focusable, so the keyboard and forms work as native */
	&:not(.radio-group-mode-list) {
		.option {
			position: relative;
			min-height: var(--lnx-control-height);
			padding: 0 var(--lnx-control-padding-x);
			justify-content: center;
			border: var(--lnx-control-border-width) solid var(--lnx-color-border-strong);
			color: var(--lnx-color-text);
			white-space: nowrap;
			transition: background .15s, border-color .15s, color .15s;

			&.has-description {
				padding-block: var(--lnx-spacing-1);
			}

			&:hover:not(.is-checked, :has(input:disabled)) {
				background: var(--lnx-color-gray-bg);
			}

			&.is-checked {
				border-color: var(--lnx-color-primary-text);
				background: var(--lnx-color-primary-text);
				color: var(--lnx-color-surface);
			}

			&:has(input:focus-visible) {
				outline: 2px solid var(--lnx-color-focus);
				outline-offset: 2px;
				z-index: 1;
			}
		}

		input {
			position: absolute;
			inset: 0;
			margin: 0;
			opacity: 0;
			pointer-events: none;
		}
	}

	&.radio-group-mode-chips .option {
		border-radius: var(--lnx-radius-5);
	}

	&.radio-group-mode-segmented {
		align-items: flex-start;

		&.is-block {
			align-items: stretch;
		}

		.options {
			flex-wrap: nowrap;
			gap: 0;
		}

		&.is-vertical .option {
			width: 100%;

			&:not(:first-child) {
				margin-left: 0;
				margin-top: calc(-1 * var(--lnx-control-border-width));
			}

			&:first-child {
				border-radius: var(--lnx-control-radius) var(--lnx-control-radius) 0 0;
			}

			&:last-child {
				border-radius: 0 0 var(--lnx-control-radius) var(--lnx-control-radius);
			}
		}

		.option {
			flex: 1;
			border-radius: 0;

			&:not(:first-child) {
				margin-left: calc(-1 * var(--lnx-control-border-width));
			}

			&:first-child {
				border-radius: var(--lnx-control-radius) 0 0 var(--lnx-control-radius);
			}

			&:last-child {
				border-radius: 0 var(--lnx-control-radius) var(--lnx-control-radius) 0;
			}
		}
	}

	&.radio-group-mode-list {
		.option {
			align-items: flex-start;
		}

		input {
			flex-shrink: 0;
			width: 16px;
			height: 16px;
			margin: .15em 0 0;
			appearance: auto;
			accent-color: var(--lnx-color-primary-text);
		}
	}
}

@media (prefers-reduced-motion: reduce) {
	.lnx-radio-group .option {
		transition: none;
	}
}
</style>
