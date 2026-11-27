<script setup lang="ts">
import { nextTick, useId, useTemplateRef, watch } from 'vue';
import { LnxDropdown } from '../dropdown';
import { DROPDOWN_PLACEMENTS, DROPDOWN_WIDTHS, type DropdownPlacement, type DropdownWidth } from '../dropdown/types';

const props = withDefaults(defineProps<{
	trigger?: 'click' | 'manual'; /* Opened by clicking the trigger, and closed by clicking outside; or only with v-model:open */
	placement?: DropdownPlacement; /* Where it goes from the trigger. It flips to the other side when it doesn't fit */
	width?: DropdownWidth; /* As wide as its content, as the trigger, or at least as the trigger */
	offsetY?: number; /* Space between the trigger and the popover */
	label?: string; /* What screen readers call the popover, when it has no heading */
}>(), {
	trigger: 'click',
	placement: DROPDOWN_PLACEMENTS.BOTTOM_START,
	width: DROPDOWN_WIDTHS.CONTENT,
	offsetY: 6,
	label: undefined, 
});

/* Whether the popover is open */
const open = defineModel<boolean>('open', { default: false });

interface PopoverApi { isOpen: boolean; open: () => void; close: () => void; toggle: () => void }
defineSlots<{
	trigger(props: PopoverApi & { attrs: Record<string, unknown> }): unknown; /* The element that opens it. Bind `attrs` to it for screen readers */
	default(props: PopoverApi): unknown; /* Content of the popover */
}>();

const id = useId();
const $content = useTemplateRef<HTMLElement>('$content');

// Focus goes into the popover when it opens, and Escape or Tab give it back to the trigger
watch(open, async (isOpen) => {
	if(!isOpen) { return; }
	await nextTick();
	const $first = $content.value?.querySelector<HTMLElement>('input, select, textarea, button, a[href], [tabindex]:not([tabindex="-1"])');
	($first ?? $content.value)?.focus({ preventScroll: true });
});
</script>

<template>
	<LnxDropdown
		:id
		v-model:open="open"
		class="lnx-popover"
		:placement
		:width
		:offset-y
		:close-on-click-outside="trigger === 'click'"
		:aria-label="label"
		:aria-labelledby="label ? undefined : `${id}-trigger`"
		role="dialog"
	>
		<template #trigger="api">
			<span
				class="lnx-popover-trigger"
				@click="props.trigger === 'click' && api.toggle()"
			>
				<slot
					name="trigger"
					v-bind="api"
					:attrs="{ id: `${id}-trigger`, 'aria-haspopup': 'dialog', 'aria-expanded': api.isOpen, 'aria-controls': api.isOpen ? id : undefined }"
				/>
			</span>
		</template>

		<template #content="api">
			<div
				ref="$content"
				class="lnx-popover-content"
				tabindex="-1"
			>
				<slot v-bind="api" />
			</div>
		</template>
	</LnxDropdown>
</template>

<style scoped lang="scss">
.lnx-popover-trigger {
	display: contents;
}

.lnx-popover-content {
	padding: var(--lnx-popover-padding, var(--lnx-spacing-3));

	&:focus {
		outline: none;
	}
}
</style>
