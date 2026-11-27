<script setup lang="ts">
import { computed, nextTick, provide, useTemplateRef, watch } from 'vue';
import {
	CalendarViewType,
	CALENDAR_VIEW_TYPES,
	Item,
	DisplayedMonth,
	Day, Month, Year,
} from './types';
import { useCalendar } from './useCalendar';
import DatePickerHeader from './DatePickerHeader.vue';
import { BUTTON_MODES, LnxButton } from '../button';
import DatePickerViewMonth from './DatePickerViewMonth.vue';
import DatePickerViewYear from './DatePickerViewYear.vue';
import DatePickerViewDecade from './DatePickerViewDecade.vue';
import { useLnxConfig } from '../config';
import { isOutOfRange } from './helpers';

const modelValue = defineModel<Date>();
const start = defineModel<Date>('start');
const end = defineModel<Date>('end');

const props = withDefaults(defineProps<{
	monthsNames?: string[]; /* Names of months to be shown. By default, from the `createLnx` locale */
	weekDaysNames?: string[]; /* Names of week days to be shown in the header of the month, starting on Sunday. By default, from the `createLnx` locale */
	firstDayOfWeek?: number; /* Day to be used as the start of the week, from 0 (Sunday) to 6. By default, from the `createLnx` locale, or Monday */
	todayText?: string; /* Text for the "select today" button. By default, the `today` text of `createLnx` */
	isItemDisabledFn?: ((item: Item) => boolean) | null; /* A function that sets an item as disabled */
	min?: Date | string; /* The first date that can be selected, as a Date or as 'YYYY-MM-DD'. Days before it are disabled, and months and years only when all their days are */
	max?: Date | string; /* The last date that can be selected, as a Date or as 'YYYY-MM-DD'. Days after it are disabled, and months and years only when all their days are */
	calendarType?: CalendarViewType; /* What is going to be the selection type of the calendar */
	isRange?: boolean; /* If two dates in a range can be selected, or if it's a single date selection */
	allowDeselect?: boolean; /* If clicking over a selected date will deselect it */
}>(), {
	monthsNames: undefined,
	weekDaysNames: undefined,
	firstDayOfWeek: undefined,
	isItemDisabledFn: undefined,
	min: undefined,
	max: undefined,
	calendarType: CALENDAR_VIEW_TYPES.DAY,
	todayText: undefined,
});

const config = useLnxConfig();
const monthsNames = computed(() => props.monthsNames ?? config.monthsNames);
const weekDaysNames = computed(() => props.weekDaysNames ?? config.weekDaysNames);
const firstDayOfWeek = computed(() => props.firstDayOfWeek ?? config.firstDayOfWeek);
const todayText = computed(() => props.todayText ?? config.texts.today);

const _componentUID = Date.now().toString(36) + Math.random().toString(36).substring(2);

provide('_componentUID', _componentUID);
provide('isRange', computed(() => props.isRange));
provide('modelValue', computed(() => modelValue));
provide('start', computed(() => start));
provide('end', computed(() => end));
provide('monthsNames', monthsNames);

const {
	currentYear,
	currentMonth,
	displayedElements,
	calendarViewType,
	changeBig,
	changeSmall,
	setToday,
} = useCalendar({
	firstDayOfWeek,
	isRange: computed(() => props.isRange),
	isItemDisabledFn: computed(() => isItemDisabled),
	initialViewType: props.calendarType,
});

// An item is disabled when it is out of the limits or the function says so
function isItemDisabled(item: Item) {
	return isOutOfRange(item, props.min, props.max) || !!props.isItemDisabledFn?.(item);
}
const isTodayDisabled = computed(() => {
	const now = new Date();
	return isItemDisabled({ number: now.getDate(), month: now.getMonth(), year: now.getFullYear(), weekDay: now.getDay() });
});

function setRangeSelection(date: Date) {
	let endSelection = date;
	if(props.calendarType === CALENDAR_VIEW_TYPES.MONTH) {
		endSelection = new Date(Date.UTC(date.getFullYear(), date.getMonth() + 1, 0));
	} else if(props.calendarType === CALENDAR_VIEW_TYPES.YEAR) {
		endSelection = new Date(Date.UTC(date.getFullYear(), 11, 31));
	}

	// When no start is set
	if(!start.value) {
		start.value = date;
		return;
	}

	// When start is set, but not the end
	if(!end.value) {
		// If the selection is before the start, then the start should be changed
		if(date < start.value) {
			start.value = date;
			return;
		}
		end.value = endSelection;
		return;
	}

	// When both start and end are set
	// If the selection is after the end, the end should be extended
	if(date > end.value) {
		end.value = endSelection;
		return;
	}

	// If the selection is before the start, the start should be extended
	if(date < start.value) {
		start.value = date;
		return;
	}

	// If the selection is between the start and the end, the start should be selected and the end cleared
	start.value = date;
	end.value = undefined;
}

const $view = useTemplateRef<typeof DatePickerViewMonth>('$view');

// Moves the focus to the selected item, else today, else the first one that can be picked
const $root = useTemplateRef<HTMLElement>('$root');
function focus() {
	const buttons = '.date-picker-item > button:not(:disabled)';
	($root.value?.querySelector<HTMLElement>(`${buttons}[aria-pressed="true"], ${buttons}[aria-current="date"]`)
		?? $root.value?.querySelector<HTMLElement>(buttons))?.focus();
}
defineExpose({ focus });

// Switching the view removes the button that had the focus, so it goes to the new view instead of the page
watch(calendarViewType, async () => {
	if(!$root.value?.contains(document.activeElement)) { return; }
	await nextTick();
	if(!$root.value?.contains(document.activeElement)) { focus(); }
});
function selectDay(day: Day) {
	if(props.calendarType !== CALENDAR_VIEW_TYPES.DAY) { return; }
	if(day.isDisabled) { return; }

	const selection = new Date(Date.UTC(day.year, day.month, day.number));
	if(!props.isRange) {
		// If the date selected is the same as the one already selected, clear it
		if(props.allowDeselect && modelValue.value?.getTime() === selection.getTime()) {
			modelValue.value = undefined;
			return;
		}
		modelValue.value = selection;
		return;
	}

	setRangeSelection(selection);
}

function selectMonth(month: Month) {
	if(month.isDisabled) { return; }

	// If the calendar type is day, just change the month and year being viewed
	if(props.calendarType === CALENDAR_VIEW_TYPES.DAY) {
		currentYear.value = month.year;
		currentMonth.value = month.number;
		calendarViewType.value = CALENDAR_VIEW_TYPES.DAY;
		return;
	}

	const selection = new Date(Date.UTC(month.year, month.number, 1));
	if(!props.isRange) {
		// If the date selected is the same as the one already selected, clear it
		if(props.allowDeselect && modelValue.value?.getTime() === selection.getTime()) {
			modelValue.value = undefined;
			return;
		}
		modelValue.value = selection;
		return;
	}

	setRangeSelection(selection);
}

function selectYear(year: Year) {
	if(year.isDisabled) { return; }

	// If the calendar type is day, just change the month and year being viewed
	if(props.calendarType !== CALENDAR_VIEW_TYPES.YEAR) {
		currentYear.value = year.number;
		currentMonth.value = 0;
		calendarViewType.value = calendarViewType.value === CALENDAR_VIEW_TYPES.YEAR
			? CALENDAR_VIEW_TYPES.MONTH
			: CALENDAR_VIEW_TYPES.DAY;
		return;
	}

	const selection = new Date(Date.UTC(year.number, 0, 1));
	if(!props.isRange) {
		// If the date selected is the same as the one already selected, clear it
		if(props.allowDeselect && modelValue.value?.getTime() === selection.getTime()) {
			modelValue.value = undefined;
			return;
		}
		modelValue.value = selection;
		return;
	}

	setRangeSelection(selection);
}
</script>

<template>
	<div
		:id="_componentUID"
		ref="$root"
		class="date-picker-window"
	>
		<div
			v-for="(item, index) in displayedElements"
			:key="index"
			class="view"
		>
			<DatePickerHeader
				v-if="monthsNames?.length"
				v-model:calendar-view="calendarViewType"
				:months-names="monthsNames"
				:item="item as DisplayedMonth"
				:index
				@change-big="changeBig($event)"
				@change-small="changeSmall($event)"
			/>

			<!-- Month calendar type -->
			<DatePickerViewMonth
				v-if="calendarViewType === CALENDAR_VIEW_TYPES.DAY"
				ref="$view"
				:displayed-month="item as DisplayedMonth"
				:week-days-names
				:first-day-of-week
				@day-selected="selectDay($event)"
			/>

			<!-- Year calendar type -->
			<DatePickerViewYear
				v-if="calendarViewType === CALENDAR_VIEW_TYPES.MONTH"
				:displayed-year="item as Month[]"
				:months-names
				@month-selected="selectMonth($event)"
			/>

			<!-- Decade calendar type -->
			<DatePickerViewDecade
				v-if="calendarViewType === CALENDAR_VIEW_TYPES.YEAR"
				:displayed-decade="item as Year[]"
				:months-names
				@year-selected="selectYear($event)"
			/>

			<!-- Today button -->
			<div
				v-if="!isRange"
				class="btn-today"
			>
				<LnxButton
					:mode="BUTTON_MODES.CLEAR"
					is-block
					:disabled="isTodayDisabled"
					@click="modelValue = setToday()"
				>
					{{ todayText }}
				</LnxButton>
			</div>
		</div>
	</div>
</template>

<style scoped lang="scss">
.date-picker-window {
	display: flex;
	min-width: 280px;
	background: var(--lnx-date-picker-window-color-bg, var(--lnx-color-surface));
	color: var(--lnx-color-text);

	.view {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 280px;
		max-width: 280px;
		padding: var(--lnx-spacing-2);

		.btn-today {
			width: 100%;
			display: flex;
			align-items: center;
			justify-content: center;
			border-top: 1px solid var(--lnx-color-divider);
		}
	}
}
</style>