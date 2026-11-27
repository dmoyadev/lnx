<script setup lang="ts">
import { computed } from 'vue';
import { BUTTON_MODES, BUTTON_SHAPES, BUTTON_VARIANTS, LnxButton } from '../button';
import { LnxIcon } from '../icon';
import { useLnxConfig } from '../config';
import { CALENDAR_VIEW_TYPES, CalendarViewType, DisplayedMonth } from './types';

const calendarView = defineModel<CalendarViewType>('calendarView');

defineProps<{
	monthsNames: string[]; /* Names of the months */
	item: DisplayedMonth; /* The current item (month or year) */
	index: number | string; /* The current index (year or decade start) */
}>();

defineEmits<{
	changeBig: [direction: 1 | -1] /* When the view has to change in a leap step */
	changeSmall: [direction: 1 | -1] /* When the view has to change by one step */
}>();

// Names of the arrow buttons: [small, big] jumps are a month and a year, a year and 10 years, or 10 and 100 years
const config = useLnxConfig();
const jumps = computed(() => {
	const { texts } = config;
	const jump = (previous: string, next: string, n = 0) => ({
		previous: previous.replace('{n}', `${n}`),
		next: next.replace('{n}', `${n}`),
	});
	const month = jump(texts.previousMonth, texts.nextMonth);
	const year = jump(texts.previousYear, texts.nextYear);
	const years = (n: number) => jump(texts.previousYears, texts.nextYears, n);
	switch(calendarView.value) {
		case CALENDAR_VIEW_TYPES.MONTH: return [year, years(10)];
		case CALENDAR_VIEW_TYPES.YEAR: return [years(10), years(100)];
		default: return [month, year];
	}
});
</script>

<template>
	<header class="date-picker-header">
		<div class="month-changers">
			<LnxButton
				:variant="BUTTON_VARIANTS.GRAYSCALE"
				:mode="BUTTON_MODES.CLEAR"
				:shape="BUTTON_SHAPES.ICON"
				class="month-button"
				:aria-label="jumps[1].previous"
				@click="$emit('changeBig', -1)"
			>
				<LnxIcon icon="mdi:chevron-double-left" />
			</LnxButton>
			<LnxButton
				:variant="BUTTON_VARIANTS.GRAYSCALE"
				:mode="BUTTON_MODES.CLEAR"
				:shape="BUTTON_SHAPES.ICON"
				class="month-button"
				:aria-label="jumps[0].previous"
				@click="$emit('changeSmall', -1)"
			>
				<LnxIcon icon="mdi:chevron-left" />
			</LnxButton>

			<!-- Polite: the arrows change what is shown here, and screen readers say it -->
			<span
				v-if="calendarView === CALENDAR_VIEW_TYPES.DAY"
				aria-live="polite"
			>
				<button
					type="button"
					class="change-view-type"
					@click="calendarView = CALENDAR_VIEW_TYPES.MONTH"
				>
					{{ (monthsNames[item.month]?.substring(0, 3) || item.month) + (monthsNames[item.month]?.length > 3 ? '.' : '') }}
				</button>
				<button
					type="button"
					class="change-view-type"
					@click="calendarView = CALENDAR_VIEW_TYPES.YEAR"
				>
					{{ item.year }}
				</button>
			</span>

			<span
				v-if="calendarView === CALENDAR_VIEW_TYPES.MONTH"
				aria-live="polite"
			>
				<button
					type="button"
					class="change-view-type"
					@click="calendarView = CALENDAR_VIEW_TYPES.YEAR"
				>
					{{ index }}
				</button>
			</span>

			<span
				v-if="calendarView === CALENDAR_VIEW_TYPES.YEAR"
				aria-live="polite"
			>
				<span>{{ index }} - {{ (+index) + 9 }}</span>
			</span>

			<LnxButton
				:variant="BUTTON_VARIANTS.GRAYSCALE"
				:mode="BUTTON_MODES.CLEAR"
				:shape="BUTTON_SHAPES.ICON"
				class="month-button"
				:aria-label="jumps[1].next"
				@click="$emit('changeBig', 1)"
			>
				<LnxIcon icon="mdi:chevron-double-right" />
			</LnxButton>
			<LnxButton
				:variant="BUTTON_VARIANTS.GRAYSCALE"
				:mode="BUTTON_MODES.CLEAR"
				:shape="BUTTON_SHAPES.ICON"
				class="month-button"
				:aria-label="jumps[0].next"
				@click="$emit('changeSmall', 1)"
			>
				<LnxIcon icon="mdi:chevron-right" />
			</LnxButton>
		</div>
	</header>
</template>

<style scoped lang="scss">
.date-picker-header {
	width: 100%;
	height: 50px;
	max-height: 50px;
	display: flex;
	align-items: center;
	padding: var(--lnx-spacing-2);
	border-bottom: 1px solid var(--lnx-color-divider);
	font-weight: var(--lnx-font-weight-regular);
	font-size: var(--lnx-font-size-body);
	color: var(--lnx-color-text);

	.month-changers {
		width: 100%;
		display: flex;
		align-items: center;

		span {
			display: flex;
			align-items: center;
			gap: var(--lnx-spacing-1);
			margin: 0 auto;

			.change-view-type {
				padding: 0;
				border: none;
				border-radius: var(--lnx-radius-1);
				background: none;
				color: inherit;
				font: inherit;
				cursor: pointer;

				&:hover {
					opacity: .8;
				}
			}
		}
	}
}
</style>