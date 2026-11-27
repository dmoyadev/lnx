<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, reactive, Ref, ref, useTemplateRef, watch } from 'vue';
import { floatingTarget, showInTopLayer } from '../helpers';
import { onClickOutside } from '../select/onClickOutside';
import { DROPDOWN_PLACEMENTS, DROPDOWN_WIDTHS, DropdownPlacement, DropdownWidth } from './types';
import { useDropdownPosition } from './useDropdownPosition';

const props = withDefaults(defineProps<{
	isOpen?: boolean; /* Deprecated: use `v-model:open`. While it's set, only the parent opens and closes the dropdown */
	offsetX?: number; /* Horizontal offset of the dropdown */
	offsetY?: number; /* Vertical offset of the dropdown */
	width?: DropdownWidth; /* How wide the content is: as the element that opens it, at least as wide, or as its own content */
	placement?: DropdownPlacement; /* Where the content goes from the trigger. It flips to the other side when it doesn't fit */
	closeOnClickOutside?: boolean; /* Closes when pressing anywhere but the trigger and the content */
	closeOnEscape?: boolean; /* Closes with Escape and gives the focus back to the trigger */
	isBlock?: boolean; /* The trigger takes the whole width of its container, like a field */
	fitContent?: boolean; /* Deprecated: use `width="min-anchor"` */
}>(), {
	isOpen: undefined,
	offsetX: undefined,
	offsetY: undefined,
	width: undefined,
	placement: DROPDOWN_PLACEMENTS.BOTTOM_START,
	closeOnClickOutside: true,
	closeOnEscape: true,
});

/* Whether the content is shown */
const open = defineModel<boolean>('open', { default: false });

const width = computed<DropdownWidth>(() => props.width ?? (props.fitContent ? DROPDOWN_WIDTHS.MIN_ANCHOR : DROPDOWN_WIDTHS.ANCHOR));
const isShown = computed(() => props.isOpen ?? open.value);

function show() { open.value = true; }
function hide() { open.value = false; }
function toggle() { open.value = !isShown.value; }
const api = reactive({
	isOpen: isShown,
	open: show,
	close: hide,
	toggle, 
});

defineSlots<{
	trigger(props: typeof api): unknown; /* The element that opens the dropdown */
	default(props: typeof api): unknown; /* Same as `trigger`, kept for older code */
	content(props: typeof api): unknown; /* The content of the dropdown */
}>();

// class and style also go to the content, so CSS variables reach it; the rest of attributes only to the content
defineOptions({ inheritAttrs: false });

const $handler = useTemplateRef<HTMLElement>('$handler');
const $dropdown = useTemplateRef<HTMLElement>('$dropdown');
const { calculatePosition } = useDropdownPosition($dropdown as Ref<HTMLElement>, $handler as Ref<HTMLElement>, reactive({
	offsetX: computed(() => props.offsetX),
	offsetY: computed(() => props.offsetY),
	placement: computed(() => props.placement),
	width,
}));

// Inside a modal <dialog> the content must live in the dialog, or it would be inert. It's also shown as a popover, above everything
const teleportTarget = ref<string | HTMLElement>('body');
watch(isShown, async (isOpen) => {
	if(isOpen) {
		teleportTarget.value = floatingTarget($handler.value);
	}
	await calculatePosition();
}, { immediate: true });

onClickOutside([$handler, $dropdown], () => {
	if(isShown.value && props.closeOnClickOutside) { hide(); }
});

const FOCUSABLE = 'input:not([type=hidden]), select, textarea, button, a[href], [tabindex]:not([tabindex="-1"])';
function focusTrigger() {
	$handler.value?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
}

function onKeydown(event: KeyboardEvent) {
	if(event.key !== 'Escape' || event.defaultPrevented || !isShown.value || !props.closeOnEscape) { return; }
	event.preventDefault(); // Also keeps a modal dialog around it open
	hide();
	nextTick(focusTrigger);
}

/* The content is teleported away from the trigger, so Tab out of it closes it and goes on from the trigger, as if it came right after it */
function onContentKeydown(event: KeyboardEvent) {
	if(event.key !== 'Tab' || event.defaultPrevented || !$dropdown.value) { return; }
	const focusables = [...$dropdown.value.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(el => !(el as HTMLButtonElement).disabled && el.getClientRects().length);
	const edge = event.shiftKey ? focusables[0] : focusables.at(-1);
	if(edge && document.activeElement !== edge && !(event.shiftKey && document.activeElement === $dropdown.value)) { return; }
	if(event.shiftKey) { event.preventDefault(); }
	// Without preventDefault, Tab then moves on from the trigger
	focusTrigger();
	hide();
}

/* When it closes with the focus inside, like after picking something, the focus goes back to the trigger instead of the page */
watch(isShown, (isOpen) => {
	if(!isOpen && $dropdown.value?.contains(document.activeElement)) { focusTrigger(); }
});
watch(isShown, (isOpen) => {
	if(typeof document === 'undefined') { return; }
	if(isOpen) {
		document.addEventListener('keydown', onKeydown);
	} else {
		document.removeEventListener('keydown', onKeydown);
	}
}, { immediate: true });
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown));

defineExpose({
	calculatePosition,
	open: show,
	close: hide,
	toggle,
	isOpen: isShown, 
});
</script>

<template>
	<div
		class="lnx-dropdown"
		:class="[$attrs.class, { 'is-block': isBlock }]"
		:style="$attrs.style as string"
	>
		<div
			ref="$handler"
			class="trigger"
		>
			<slot
				name="trigger"
				v-bind="api"
			>
				<slot v-bind="api" />
			</slot>
		</div>

		<Teleport :to="teleportTarget">
			<Transition>
				<div
					v-if="isShown"
					ref="$dropdown"
					class="wrapper"
					:class="{ 'fit-content': width !== DROPDOWN_WIDTHS.ANCHOR }"
					popover="manual"
					tabindex="-1"
					v-bind="$attrs"
					@keydown="onContentKeydown"
					@vue:mounted="({ el }: { el: Element }) => showInTopLayer(el)"
				>
					<slot
						name="content"
						v-bind="api"
					/>
				</div>
			</Transition>
		</Teleport>
	</div>
</template>

<style scoped lang="scss">
.lnx-dropdown {
	position: relative;
	display: inline-block;
	vertical-align: top;

	&.is-block {
		display: block;
		width: 100%; /* Fields fill their container, like the input does */
	}
}

.wrapper {
	/* A popover is centered by the browser: it's placed by hand instead */
	position: fixed;
	inset: 0 auto auto 0;
	margin: 0;
	padding: 0;
	overflow: auto;
	will-change: opacity;
	background: var(--lnx-dropdown-bg, var(--lnx-select-list-color-bg, var(--lnx-color-surface)));
	color: var(--lnx-color-text);
	z-index: calc(var(--lnx-zindex-modal) + 1); /* Where there's no popover */
	border: 1px solid var(--lnx-color-border);
	border-radius: var(--lnx-surface-radius);
	box-shadow: var(--lnx-elevation-3);
	max-height: var(--lnx-dropdown-max-height, 296px);
	overflow-y: auto;

	&.fit-content {
		max-height: none;
	}

	&:focus {
		outline: none;
	}
}

.v-enter-active,
.v-leave-active {
	transition: opacity .2s;
}

.v-enter-from,
.v-leave-to {
	opacity: 0;
}
</style>
