<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref, Ref, useId, useTemplateRef, watch, computed } from 'vue';
import { floatingTarget, showInTopLayer } from '../helpers';
import { DROPDOWN_PLACEMENTS, DROPDOWN_WIDTHS, type DropdownPlacement } from '../dropdown/types';
import { useDropdownPosition } from '../dropdown/useDropdownPosition';
import { LnxKbd } from '../shortcuts';

const props = withDefaults(defineProps<{
	text?: string; /* What the tooltip says */
	placement?: DropdownPlacement; /* Where it goes from the element. It flips to the other side when it doesn't fit */
	openDelay?: number; /* Milliseconds the pointer must rest on the element before it shows. Keyboard focus shows it at once */
	closeDelay?: number; /* Milliseconds before it hides, so the pointer can move onto it */
	shortcut?: string; /* A keyboard shortcut shown after the text, like 'mod+k' */
	disabled?: boolean; /* Never shows */
}>(), {
	text: '',
	placement: DROPDOWN_PLACEMENTS.TOP,
	openDelay: 400,
	closeDelay: 100,
	shortcut: undefined, 
});

defineSlots<{
	default(): unknown; /* The element the tooltip describes. It should be focusable, like a button */
	content(): unknown; /* Content of the tooltip, instead of `text` */
}>();

const id = useId();
const isOpen = ref(false);
const teleportTarget = ref<string | HTMLElement>('body');
const $anchor = useTemplateRef<HTMLElement>('$anchor');
const $tooltip = useTemplateRef<HTMLElement>('$tooltip');
const $description = useTemplateRef<HTMLElement>('$description');
const { calculatePosition } = useDropdownPosition($tooltip as Ref<HTMLElement>, $anchor as Ref<HTMLElement>, reactive({
	placement: computed(() => props.placement),
	offsetY: 6,
	width: DROPDOWN_WIDTHS.CONTENT,
}));

let timer: ReturnType<typeof setTimeout> | undefined;
function show(delay: number) {
	clearTimeout(timer);
	if(props.disabled) { return; }
	timer = setTimeout(() => {
		teleportTarget.value = floatingTarget($anchor.value);
		isOpen.value = true;
	}, delay);
}
function hide(delay = props.closeDelay) {
	clearTimeout(timer);
	timer = setTimeout(() => { isOpen.value = false; }, delay);
}
watch(isOpen, (value) => {
	if(value) { void calculatePosition(); }
});
watch(() => props.disabled, (value) => {
	if(value) { hide(0); }
});

function onKeydown(event: KeyboardEvent) {
	if(event.key === 'Escape' && isOpen.value) {
		hide(0);
	}
}
// Screen readers read the hidden description of the element, so the tooltip itself is only visual
onMounted(() => {
	document.addEventListener('keydown', onKeydown);
	const $trigger = $anchor.value?.firstElementChild;
	const describedBy = $trigger?.getAttribute('aria-describedby');
	if($trigger && $trigger !== $description.value && !describedBy?.split(' ').includes(id)) {
		$trigger.setAttribute('aria-describedby', [describedBy, id].filter(Boolean).join(' '));
	}
});
onBeforeUnmount(() => {
	clearTimeout(timer);
	document.removeEventListener('keydown', onKeydown);
});
</script>

<template>
	<span
		ref="$anchor"
		class="lnx-tooltip-anchor"
		@pointerenter="$event.pointerType === 'mouse' && show(openDelay)"
		@pointerleave="hide()"
		@focusin="($event.target as Element).matches(':focus-visible') && show(0)"
		@focusout="hide(0)"
	>
		<slot />
		<!-- Only read through the aria-describedby of the element, not as text after it -->
		<span
			:id
			ref="$description"
			class="sr-only"
			aria-hidden="true"
		>
			<slot name="content">{{ text }}</slot>
		</span>

		<Teleport :to="teleportTarget">
			<Transition>
				<div
					v-if="isOpen"
					ref="$tooltip"
					class="lnx-tooltip"
					popover="manual"
					aria-hidden="true"
					@vue:mounted="({ el }: { el: Element }) => showInTopLayer(el)"
					@pointerenter="show(0)"
					@pointerleave="hide()"
				>
					<slot name="content">{{ text }}</slot>
					<LnxKbd
						v-if="shortcut"
						:combo="shortcut"
						size="xs"
					/>
				</div>
			</Transition>
		</Teleport>
	</span>
</template>

<style scoped lang="scss">
.lnx-tooltip-anchor {
	display: inline-flex;
	vertical-align: middle;
}

.lnx-tooltip {
	position: fixed;
	inset: 0 auto auto 0;
	z-index: calc(var(--lnx-zindex-modal) + 2);
	margin: 0;
	max-width: var(--lnx-tooltip-max-width, 260px);
	padding: var(--lnx-spacing-1) var(--lnx-spacing-2);
	display: inline-flex;
	align-items: center;
	gap: var(--lnx-spacing-2);
	overflow: visible;
	border: none;
	border-radius: var(--lnx-radius-2);
	background: var(--lnx-tooltip-bg, var(--lnx-color-text));
	color: var(--lnx-tooltip-color, var(--lnx-color-bg));
	box-shadow: var(--lnx-elevation-2);
	font-size: var(--lnx-font-size-legal);
	line-height: 1.4;
	text-wrap: balance;

	:deep(.lnx-kbd) {
		opacity: .8;
	}
}

.v-enter-active,
.v-leave-active {
	transition: opacity .12s;
}

.v-enter-from,
.v-leave-to {
	opacity: 0;
}
</style>
