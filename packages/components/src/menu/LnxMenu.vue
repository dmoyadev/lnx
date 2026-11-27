<script setup lang="ts" generic="I extends MenuItem">
import { computed, nextTick, ref, useId, useTemplateRef, watch } from 'vue';
import { LnxDropdown } from '../dropdown';
import { DROPDOWN_PLACEMENTS, DROPDOWN_WIDTHS, type DropdownPlacement } from '../dropdown/types';
import { LnxIcon } from '../icon';
import { LnxKbd } from '../shortcuts';
import type { MenuApi, MenuItem } from './types';

const props = withDefaults(defineProps<{
	items: I[]; /* Actions, dividers and headers. Items can have extra properties, which reach `select` and the `item` slot typed */
	placement?: DropdownPlacement; /* Where it goes from the trigger. It flips to the other side when it doesn't fit */
	width?: number | string; /* Width of the menu, in px or any CSS length. By default, as wide as its items */
	closeOnSelect?: boolean; /* Closes after an item is selected */
}>(), {
	placement: DROPDOWN_PLACEMENTS.BOTTOM_START,
	width: undefined,
	closeOnSelect: true, 
});

/* Whether the menu is open */
const open = defineModel<boolean>('open', { default: false });

const emit = defineEmits<{
	select: [item: I] /* When an item is clicked, or picked with Enter or Space */
}>();

defineSlots<{
	trigger(props: MenuApi & { attrs: Record<string, unknown> }): unknown; /* The button that opens it. Bind `attrs` to it for screen readers */
	item(props: { item: I }): unknown; /* Content of each item, instead of its icon, labels and shortcut */
}>();

const id = useId();
const $menu = useTemplateRef<HTMLElement>('$menu');
const $trigger = useTemplateRef<HTMLElement>('$trigger');
const cssWidth = computed(() => (typeof props.width === 'number' ? `${props.width}px` : props.width));
const isAction = (item: I) => !item.type || item.type === 'item';

/* Roving focus: only one item is focused at a time, and the arrows move it */
const focusFirst = ref<'first' | 'last'>('first');
function enabledItems() {
	return [...($menu.value?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? [])];
}
function focusItem(target: 'first' | 'last' | 1 | -1) {
	const items = enabledItems();
	const index = items.indexOf(document.activeElement as HTMLElement);
	const next = target === 'first' ? items[0]
		: target === 'last' ? items.at(-1)
			: items[(index + target + items.length) % items.length];
	next?.focus();
}
watch(open, async (isOpen) => {
	if(!isOpen) { return; }
	await nextTick();
	focusItem(focusFirst.value);
	focusFirst.value = 'first';
});

function onMenuKeydown(event: KeyboardEvent, close: () => void) {
	const moves: Record<string, 'first' | 'last' | 1 | -1> = {
		ArrowDown: 1,
		ArrowUp: -1,
		Home: 'first',
		End: 'last', 
	};
	const move = moves[event.key];
	if(move !== undefined) {
		event.preventDefault();
		focusItem(move);
	} else if(event.key === 'Tab') {
		close(); // Tab leaves the menu, as in native menus
	}
}

function onTriggerKeydown(event: KeyboardEvent, openMenu: () => void) {
	if(event.key === 'ArrowDown' || event.key === 'ArrowUp') {
		event.preventDefault();
		focusFirst.value = event.key === 'ArrowDown' ? 'first' : 'last';
		openMenu();
	}
}

function select(item: I, close: () => void) {
	if(item.disabled) { return; }
	emit('select', item);
	if(props.closeOnSelect) {
		close();
		// Focus goes back to the button that opened it, as when it's closed with Escape
		nextTick(() => $trigger.value?.querySelector<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])')?.focus());
	}
}
</script>

<template>
	<LnxDropdown
		v-model:open="open"
		class="lnx-menu"
		:placement
		:width="DROPDOWN_WIDTHS.CONTENT"
		:offset-y="4"
	>
		<template #trigger="api">
			<span
				ref="$trigger"
				class="lnx-menu-trigger"
				@click="api.toggle()"
				@keydown="onTriggerKeydown($event, api.open)"
			>
				<slot
					name="trigger"
					v-bind="api"
					:attrs="{ 'aria-haspopup': 'menu', 'aria-expanded': api.isOpen, 'aria-controls': api.isOpen ? id : undefined }"
				/>
			</span>
		</template>

		<template #content="api">
			<ul
				:id
				ref="$menu"
				class="lnx-menu-list"
				role="menu"
				:style="{ width: cssWidth }"
				@keydown="onMenuKeydown($event, api.close)"
			>
				<template
					v-for="(item, index) in items"
					:key="index"
				>
					<li
						v-if="item.type === 'divider'"
						class="divider"
						role="separator"
					/>
					<li
						v-else-if="item.type === 'header'"
						class="header"
						role="presentation"
					>
						{{ item.label }}
					</li>
					<li
						v-else-if="isAction(item)"
						class="item"
						:class="{ 'is-danger': item.danger }"
						role="menuitem"
						tabindex="-1"
						:aria-disabled="item.disabled || undefined"
						@click="select(item, api.close)"
						@keydown.enter.space.prevent="select(item, api.close)"
						@pointermove="!item.disabled && ($event.currentTarget as HTMLElement).focus()"
					>
						<slot
							name="item"
							:item
						>
							<LnxIcon
								v-if="item.icon"
								:icon="item.icon"
								class="icon"
							/>
							<span class="labels">
								<span>{{ item.label }}</span>
								<small
									v-if="item.sublabel"
									class="sublabel"
								>{{ item.sublabel }}</small>
							</span>
							<LnxKbd
								v-if="item.shortcut"
								:combo="item.shortcut"
								size="xs"
							/>
						</slot>
					</li>
				</template>
			</ul>
		</template>
	</LnxDropdown>
</template>

<style scoped lang="scss">
.lnx-menu-trigger {
	display: contents;
}

.lnx-menu-list {
	min-width: var(--lnx-menu-min-width, 180px);
	max-width: 100dvw;
	margin: 0;
	padding: var(--lnx-spacing-1);
	list-style: none;
	font-size: var(--lnx-control-font-size);
}

.item {
	display: flex;
	align-items: center;
	gap: var(--lnx-spacing-2);
	min-height: var(--lnx-control-height);
	padding: var(--lnx-spacing-1) var(--lnx-spacing-2);
	border-radius: var(--lnx-control-radius);
	color: var(--lnx-color-text);
	cursor: pointer;
	user-select: none;

	&:focus {
		outline: none;
		background: var(--lnx-color-gray-bg);
	}

	&:focus-visible {
		outline: 2px solid var(--lnx-color-primary);
		outline-offset: -2px;
	}

	&.is-danger {
		color: var(--lnx-color-danger);

		&:focus {
			background: color-mix(in srgb, var(--lnx-color-danger) 12%, transparent);
		}
	}

	&[aria-disabled="true"] {
		opacity: .5;
		cursor: default;
	}

	.icon {
		flex-shrink: 0;
		font-size: 1.15em;
	}

	.labels {
		flex: 1;
		min-width: 0;
		display: flex;
		flex-direction: column;
	}

	.sublabel {
		color: var(--lnx-color-text-muted);
		font-size: var(--lnx-font-size-legal);
	}

	&.is-danger .sublabel {
		color: inherit;
		opacity: .8;
	}

	:deep(.lnx-kbd) {
		margin-left: auto;
		color: var(--lnx-color-text-muted);
	}
}

.header {
	padding: var(--lnx-spacing-2) var(--lnx-spacing-2) var(--lnx-spacing-1);
	color: var(--lnx-color-text-muted);
	font-size: var(--lnx-font-size-legal);
	font-weight: var(--lnx-font-weight-bold);
}

.divider {
	height: 1px;
	margin: var(--lnx-spacing-1) calc(-1 * var(--lnx-spacing-1));
	background: var(--lnx-color-divider);
}
</style>
