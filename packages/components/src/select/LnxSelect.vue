<script setup lang="ts" generic="T, U">
import { LnxInput } from '../input';
import { LnxIcon } from '../icon';
import { LnxSpinner } from '../spinner';
import { BUTTON_MODES, BUTTON_SHAPES, BUTTON_VARIANTS, LnxButton } from '../button';
import { computed, nextTick, ref, useAttrs, useId, useTemplateRef, watch } from 'vue';
import { isEmpty, normalizeString, type ControlSize } from '../helpers';
import { LnxDropdown } from '../dropdown';
import { useLnxConfig } from '../config';

const config = useLnxConfig();

const [modelValue, modifiers] = defineModel<U, 'convert'>({
	set(value: U) {
		if(!!modifiers.convert && !!props.convertFn && typeof value !== 'string' && !isEmpty(value)) {
			return props.convertFn(value as unknown as T);
		}

		return value as U;
	},
});

const props = withDefaults(
	defineProps<{
		options?: T[]; /* The options to be shown in the select. Object options may have `disabled`, `description` and `icon` */
		areOptionsAsync?: boolean; /* Indicates if the options are loaded asynchronously */
		labelProperty?: string; /* The property of the option to be shown as a label */
		valueProperty?: string; /* The property of the option that goes into the v-model, like 'id', instead of the whole option */
		trackBy?: string; /* The property that identifies an option, to know which one is selected when the v-model holds whole options */
		searchPlaceholderText?: string; /* The placeholder text of the search input. By default, the `search` text of `createLnx` */
		convertFn?: (value: T) => T | U; /* Function to convert the v-model value to something */
		isLoading?: boolean; /* When loading, it is disabled and shows different content */
		isClearable?: boolean; /* Shows a button that empties the selection */
		searchable?: boolean; /* Lets the user type to filter the options. When false, it works like a native select */
		size?: ControlSize; /* Height of the field: sm, md or lg. Same as the lnx-size-* classes */
		hasError?: boolean; /* Indicates if it should show the error slot */
		loadingOptions?: boolean; /* Indicates if the options are being loaded asynchronously at the moment */
		customValidity?: string; /* The error message of the input. It is the default value for the `error` slot */
	}>(), {
		options: () => [],
		convertFn: undefined,
		customValidity: undefined,
		labelProperty: '',
		valueProperty: undefined,
		trackBy: undefined,
		searchPlaceholderText: undefined,
		searchable: true,
		size: undefined,
	},
);

const emit = defineEmits<{
	query: [query: string] /* When the input search is written */
	select: [option: T] /* When an option is selected */
	clear: [] /* When the selection is emptied with the clear button */
}>();

const slots = defineSlots<{
	default(): unknown; /* The label of the input */
	helper(): unknown; /* The helper message of the input */
	error(): unknown; /* The error message of the input */
	option(props: { option: T; isSelected: boolean; isActive: boolean }): unknown; /* How the option will be shown in the list */
	optionInput(props: { value: U }): unknown; /* How the option will be shown in the input when selected */
	loadingOptions(): unknown; /* What will be shown when async options are being loaded */
	notFound(): unknown; /* What will be shown when there are no options to show */
}>();
const inputSlotNames = Object.keys(slots).filter(slot => ['default', 'helper', 'error'].includes(slot)) as ('default' | 'helper' | 'error')[];

// class and style go to the dropdown (so CSS vars reach the options list); the rest goes to the input
defineOptions({ inheritAttrs: false });
const $attrs = useAttrs();
const inputAttrs = computed(() => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { class: _class, style, ...rest } = $attrs;
	return rest;
});
const isReadonly = computed(() => props.isLoading || !!('readonly' in $attrs && ($attrs.readonly || $attrs.readonly === '')));
const isDisabled = computed(() => props.isLoading || !!('disabled' in $attrs && ($attrs.disabled || $attrs.disabled === '')));

const listId = useId();
const optionId = (index: number) => `${listId}-${index}`;

const showOptions = ref(false);
const $dropdown = useTemplateRef<InstanceType<typeof LnxDropdown>>('$dropdown');

const searchQuery = ref<string>('');
watch(searchQuery, (newValue) => {
	$dropdown.value?.calculatePosition();
	emit('query', newValue);
});

/* A property of an object option, or nothing for primitive options */
function field(option: unknown, key: string | undefined): unknown {
	return key && typeof option === 'object' && option !== null ? (option as Record<string, unknown>)[key] : undefined;
}
const isOptionDisabled = (option: T) => field(option, 'disabled') === true;
function optionLabel(option: T) {
	const label = field(option, props.labelProperty);
	return label === undefined ? String(option) : String(label);
}

function getAllValuesOfObject(obj: Record<string, unknown>): unknown[] {
	let values: unknown[] = [];

	for (const key in obj) {
		if (!Object.prototype.hasOwnProperty.call(obj, key)) {
			continue;
		}

		const value = obj[key];
		if (typeof value === 'object' && value !== null) {
			values = values.concat(getAllValuesOfObject(value as Record<string, unknown>));
			continue;
		}

		values.push(value);
	}
	return values;
}

const filteredOptions = computed<T[]>(() => {
	if (!searchQuery.value || props.areOptionsAsync) {
		return props.options;
	}

	return props.options.filter((option) => {
		if(typeof option === 'object' && option !== null) {
			const optionValues = getAllValuesOfObject(option as Record<string, unknown>);
			return optionValues.some(value => normalizeString(String(value)).includes(normalizeString(searchQuery.value)));
		}
		return normalizeString(String(option)).includes(normalizeString(searchQuery.value));
	});
});
watch(filteredOptions, () => {
	activeIndex.value = null;
	$dropdown.value?.calculatePosition();
}, { deep: true });

function isSelected(option: T) {
	if (isEmpty(modelValue.value)) {
		return false;
	}
	if (props.valueProperty) {
		return field(option, props.valueProperty) === modelValue.value;
	}
	if (!!props.convertFn) {
		return JSON.stringify(props.convertFn(option)) === JSON.stringify(modelValue.value);
	}
	if (props.trackBy) {
		return field(option, props.trackBy) === field(modelValue.value, props.trackBy);
	}

	return JSON.stringify(option) === JSON.stringify(modelValue.value);
}
const selectedOption = computed(() => props.options.find(isSelected));

const inputValue = computed<string>(() => {
	if (searchQuery.value) {
		return searchQuery.value;
	}

	if (isEmpty(modelValue.value)) {
		return '';
	}

	// When there is a selected option and options are shown, clear the input to allow filtering
	if (showOptions.value && props.searchable) {
		return '';
	}

	// When a custom option input slot is provided, show nothing in the input to allow the slot to be shown
	if(!!slots.optionInput) {
		return '';
	}

	if (selectedOption.value !== undefined) {
		return optionLabel(selectedOption.value);
	}

	// When there is a selected option and a label property
	const label = field(modelValue.value, props.labelProperty);
	if (label !== undefined) {
		return String(label);
	}

	if (typeof modelValue.value === 'object') {
		console.warn('⚠️ [LnxSelect]: When using a non-string v-model value, a labelProperty, valueProperty or convertFn must be provided to show the selected value properly.');
	}

	return String(modelValue.value);
});

const $input = useTemplateRef<InstanceType<typeof LnxInput>>('$input');

function hideOptionsList() {
	showOptions.value = false;
}
watch(showOptions, (isOpen) => {
	if (!isOpen) {
		activeIndex.value = null;
		searchQuery.value = '';
	}
});

async function showOptionsList() {
	if (isDisabled.value || isReadonly.value || showOptions.value) {
		return;
	}

	searchQuery.value = '';
	activeIndex.value = null;
	showOptions.value = true;
	await $dropdown.value?.calculatePosition();
}

/* The option highlighted with the keyboard. Focus stays in the input, which points to it with aria-activedescendant */
const activeIndex = ref<number | null>(null);
function moveActive(step: 1 | -1) {
	const list = filteredOptions.value;
	if (!showOptions.value) {
		showOptionsList();
	}
	let index = activeIndex.value ?? (step === 1 ? -1 : list.length);
	let tries = list.length;
	while (tries-- > 0) {
		index = (index + step + list.length) % list.length;
		if (!isOptionDisabled(list[index]!)) {
			activeIndex.value = index;
			nextTick(() => document.getElementById(optionId(index))?.scrollIntoView({ block: 'nearest' }));
			return;
		}
	}
}

function onEnter(event: KeyboardEvent) {
	if (!showOptions.value) {
		showOptionsList();
		return;
	}
	const option = activeIndex.value === null ? undefined : filteredOptions.value[activeIndex.value];
	if (option !== undefined) {
		event.preventDefault(); // Not the submit of a form around it
		select(option);
	}
}

function select(option: T) {
	if (isOptionDisabled(option)) {
		return;
	}
	modelValue.value = (props.valueProperty ? field(option, props.valueProperty) : option) as U;
	emit('select', option);
	hideOptionsList();
}

function clear() {
	modelValue.value = undefined as U;
	emit('clear');
	$input.value?.$input?.focus();
}

const dropdownOffsetY = computed(() => {
	let total = 6;
	if (!!slots.helper) {
		total -= 16;
	}
	if (!!slots.error) {
		total -= 16;
	}
	return total;
});
</script>

<template>
	<LnxDropdown
		ref="$dropdown"
		v-model:open="showOptions"
		:class="$attrs.class"
		:style="$attrs.style"
		:offset-y="dropdownOffsetY"
		is-block
	>
		<div
			class="select"
			:class="{ 'has-error': hasError, 'is-not-searchable': !searchable }"
			@click="showOptionsList()"
		>
			<LnxInput
				v-bind="inputAttrs"
				ref="$input"
				:model-value="inputValue"
				:is-loading
				:has-error
				:custom-validity
				:size
				:placeholder="showOptions && searchable ? (searchPlaceholderText ?? config.texts.search) : $attrs.placeholder"
				:inputmode="searchable ? undefined : 'none'"
				type="text"
				role="combobox"
				autocomplete="off"
				aria-haspopup="listbox"
				:aria-autocomplete="searchable ? 'list' : 'none'"
				:aria-expanded="showOptions"
				:aria-controls="listId"
				:aria-activedescendant="showOptions && activeIndex !== null ? optionId(activeIndex) : undefined"
				@update:model-value="searchQuery = String($event ?? '')"
				@beforeinput="!searchable && $event.preventDefault()"
				@keydown.up.prevent="moveActive(-1)"
				@keydown.down.prevent="moveActive(1)"
				@keydown.enter="onEnter"
				@keydown.space="!searchable && ($event.preventDefault(), onEnter($event))"
				@keydown.tab="hideOptionsList()"
			>
				<!-- Pass all slots to the input -->
				<template
					v-for="name in inputSlotNames"
					#[name]
				>
					<slot :name />
				</template>

				<template #icon>
					<LnxButton
						v-if="isClearable && !isEmpty(modelValue) && !isDisabled && !isReadonly"
						:variant="BUTTON_VARIANTS.GRAYSCALE"
						:mode="BUTTON_MODES.CLEAR"
						:shape="BUTTON_SHAPES.ICON"
						class="btn-icon"
						:aria-label="config.texts.clear"
						@click.stop="clear()"
					>
						<LnxIcon icon="mdi:close" />
					</LnxButton>
					<LnxIcon
						icon="mdi:chevron-down"
						class="chevron"
						:class="{ 'is-open': showOptions }"
					/>
				</template>

				<template
					v-if="!isEmpty(modelValue) && !!$slots.optionInput && !(showOptions && searchable)"
					#overlay
				>
					<div class="input-content">
						<slot
							name="optionInput"
							:value="modelValue as U"
						>
							{{ modelValue }}
						</slot>
					</div>
				</template>
			</LnxInput>
			<!-- Says when the search matches nothing, since the focus stays in the input -->
			<span
				class="sr-only"
				role="status"
			>{{ showOptions && searchable && !loadingOptions && !filteredOptions?.length ? config.texts.notFound : '' }}</span>
		</div>

		<template #content>
			<ul
				:id="listId"
				class="list"
				role="listbox"
			>
				<!-- Normal state -->
				<template v-if="filteredOptions?.length">
					<li
						v-for="(option, index) in filteredOptions"
						:id="optionId(index)"
						:key="index"
						class="list-option"
						:class="{
							'selected': isSelected(option),
							'is-active': index === activeIndex,
							'is-disabled': isOptionDisabled(option),
						}"
						role="option"
						:aria-selected="isSelected(option)"
						:aria-disabled="isOptionDisabled(option) || undefined"
						@mousedown.prevent
						@click.stop="select(option)"
						@mousemove="!isOptionDisabled(option) && (activeIndex = index)"
					>
						<LnxIcon
							v-if="field(option, 'icon')"
							:icon="String(field(option, 'icon'))"
							class="list-option-icon"
						/>
						<span class="list-option-label">
							<slot
								name="option"
								:option
								:is-selected="isSelected(option)"
								:is-active="index === activeIndex"
							>
								<span>{{ optionLabel(option) }}</span>
								<small
									v-if="field(option, 'description')"
									class="list-option-description"
								>{{ field(option, 'description') }}</small>
							</slot>
						</span>

						<span
							v-if="isSelected(option)"
							class="selected-option-icon"
						>
							<LnxIcon
								:size="12"
								icon="mdi:check"
							/>
						</span>
					</li>
				</template>

				<!-- Loading state -->
				<li
					v-else-if="loadingOptions"
					class="list-option empty"
					role="option"
					aria-disabled="true"
					aria-selected="false"
				>
					<slot name="loadingOptions">
						<LnxSpinner size="16px" />
					</slot>
				</li>

				<!-- Empty state -->
				<li
					v-else
					class="list-option empty"
					role="option"
					aria-disabled="true"
					aria-selected="false"
				>
					<slot name="notFound">
						<small class="list-option-label">{{ config.texts.notFound }}</small>
					</slot>
				</li>
			</ul>
		</template>
	</LnxDropdown>
</template>

<style scoped lang="scss">
.select {
	position: relative;

	&:has(.input-content) :deep(input::placeholder) {
		color: transparent;
	}

	&.is-not-searchable :deep(input) {
		caret-color: transparent;
		cursor: pointer;
	}

	.chevron {
		transition: rotate .15s;

		&.is-open {
			rotate: 180deg;
		}
	}

	// Rendered inside the input box, so the label, messages and line height around it don't move it
	.input-content {
		position: absolute;
		inset: 0;
		line-height: var(--lnx-control-height); // Centers it vertically; flex would break the ellipsis
		padding: 0 calc(var(--lnx-control-padding-x) + 1.4em + var(--lnx-spacing-1)) 0 var(--lnx-control-padding-x);
		font-size: var(--lnx-control-font-size);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
		pointer-events: none;
	}
}

.list {
	display: flex;
	flex-direction: column;
	gap: var(--lnx-spacing-1);
	margin: 0;
	padding: var(--lnx-spacing-1);
	font-size: var(--lnx-control-font-size);

	.list-option {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--lnx-spacing-1);
		min-height: var(--lnx-control-height);
		padding: 0 var(--lnx-control-padding-x);

		border-radius: var(--lnx-control-radius);

		&:not(.empty, .is-disabled) {
			cursor: pointer;
		}

		&.is-active:not(.empty),
		&.selected:not(.empty) {
			background: var(--lnx-color-gray-bg);
		}

		&.is-active.selected {
			background: var(--lnx-color-gray-bg-accent);
		}

		&.is-disabled {
			opacity: .5;
			cursor: not-allowed;
		}

		.list-option-icon {
			flex-shrink: 0;
			font-size: 1.1em;
		}

		.list-option-label {
			flex: 1;
			min-width: 0;
			display: flex;
			flex-direction: column;
			padding: var(--lnx-spacing-1) 0;
		}

		.list-option-description {
			color: var(--lnx-color-text-muted);
			font-size: var(--lnx-font-size-legal);
		}

		&.empty {
			text-align: center;
			justify-content: center;
			font-style: italic;
		}
	}
}
</style>