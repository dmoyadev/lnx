<script setup lang="ts">
import { computed, nextTick, useId, useTemplateRef, watch } from 'vue';
import { BUTTON_MODES, BUTTON_SHAPES, BUTTON_VARIANTS, LnxButton } from '../button';
import { LnxIcon } from '../icon';
import { useLnxConfig } from '../config';
import { backdropListeners } from '../helpers';

const config = useLnxConfig();

const props = withDefaults(defineProps<{
	title?: string; /* Title of the modal */
	hideCloseButton?: boolean; /* Hide the close button in the top right corner. Esc doesn't close it either */
	allowCloseOnOverlayClick?: boolean; /* Allow closing the modal when clicking on the overlay */
	size?: 'sm' | 'md' | 'lg' | 'full'; /* Fixed width of the dialog: 400px, 560px, 800px or the whole screen. By default it fits its content */
	maxWidth?: number | string; /* Largest width of the dialog, in px or any CSS length */
	placement?: 'center' | 'left' | 'right' | 'bottom'; /* Centered dialog, or a drawer that slides in from a side of the screen */
}>(), {
	title: '',
	size: undefined,
	maxWidth: undefined,
	placement: 'center', 
});

const emit = defineEmits<{
	open: [] /* When the modal dialog is opened */
	close: [] /* When the modal dialog is closed */
}>();

defineSlots<{
	default(props: { open: () => void, close: () => void }): unknown; /* Opener element */
	icon(): unknown /* Shown next to the title of the modal */
	header(props: { close: () => void }): unknown /* Replaces the title and icon, next to the close button */
	content(props: { close: () => void }): unknown; /* The main content of the modal */
	footer(props: { close: () => void }): unknown; /* Shown at the end of the dialog, usually its actions */
	actions(props: { close: () => void }): unknown; /* Same as `footer`, kept for compatibility */
}>();

/* Whether the modal is open. Use v-model:open to control it, or the open and close functions of the default slot */
const isOpen = defineModel<boolean>('open', { default: false });
defineExpose({ isOpen });

const titleId = useId();
const $dialog = useTemplateRef<HTMLDialogElement>('$dialog');
// showModal() puts the dialog in the top layer: background is inert, focus stays inside and Esc fires `cancel`
let $opener: HTMLElement | null = null;
watch(isOpen, async (value) => {
	if(!value) {
		emit('close');
		return;
	}
	emit('open');
	$opener = document.activeElement as HTMLElement | null;
	await nextTick();
	if($dialog.value && !$dialog.value.open) {
		$dialog.value.showModal();
	}
}, { flush: 'post' });

function onCancel(event: Event) {
	event.preventDefault(); // Let the component remove the dialog so the state and the `close` event stay in sync
	if(!props.hideCloseButton) {
		closeModal();
	}
}

// Only a press and release both on the backdrop closes it, not a text selection dragged out of the dialog
const backdrop = backdropListeners(() => {
	if(props.allowCloseOnOverlayClick) {
		closeModal();
	}
});

function openModal() {
	isOpen.value = true;
}
function closeModal() {
	isOpen.value = false;
}

const dialogStyle = computed(() => ({ '--lnx-modal-max-width': typeof props.maxWidth === 'number' ? `${props.maxWidth}px` : props.maxWidth }));
</script>

<template>
	<slot
		:open="openModal"
		:close="closeModal"
	/>

	<Teleport to="body">
		<!-- The dialog is removed instead of closed, so focus is given back by hand once the page is no longer inert -->
		<Transition @after-leave="$opener?.focus()">
			<dialog
				v-if="isOpen"
				ref="$dialog"
				v-bind="$attrs"
				class="lnx-modal modal"
				:class="[`is-${placement}`, size && `is-size-${size}`, { 'is-backdrop-clickable': allowCloseOnOverlayClick }]"
				:style="dialogStyle"
				:aria-labelledby="title || $slots.icon || $slots.header ? titleId : undefined"
				@cancel="onCancel"
				@pointerdown="backdrop.onPointerdown"
				@click="backdrop.onClick"
			>
				<header v-if="title || $slots.icon || $slots.header || !hideCloseButton">
					<div
						v-if="$slots.header"
						:id="titleId"
						class="header-content"
					>
						<slot
							name="header"
							:close="closeModal"
						/>
					</div>
					<h2
						v-else-if="title || $slots.icon"
						:id="titleId"
					>
						<slot name="icon" />
						{{ title }}
					</h2>

					<LnxButton
						v-if="!hideCloseButton"
						class="btn-close"
						:aria-label="config.texts.close"
						:variant="BUTTON_VARIANTS.GRAYSCALE"
						:mode="BUTTON_MODES.CLEAR"
						:shape="BUTTON_SHAPES.ICON"
						@click="closeModal()"
					>
						<LnxIcon icon="mdi:times" />
					</LnxButton>
				</header>

				<slot
					name="content"
					:close="closeModal"
				/>

				<footer v-if="$slots.footer || $slots.actions">
					<slot
						name="footer"
						:close="closeModal"
					>
						<slot
							name="actions"
							:close="closeModal"
						/>
					</slot>
				</footer>
			</dialog>
		</Transition>
	</Teleport>
</template>

<style scoped lang="scss">
.lnx-modal {
	--lnx-modal-width: auto;

	background: var(--lnx-modal-bg, var(--lnx-color-surface));
	color: var(--lnx-color-text);
	width: var(--lnx-modal-width);
	min-width: 200px;
	max-width: min(var(--lnx-modal-max-width, 95dvw), 95dvw);
	min-height: 200px;
	max-height: 95dvh;
	overflow-y: auto;
	display: flex;
	flex-direction: column;
	gap: var(--lnx-spacing-2);
	padding: 0 var(--lnx-spacing-4);
	border-radius: var(--lnx-surface-radius);
	border: 1px solid var(--lnx-color-border);

	&.is-size-sm { --lnx-modal-width: 400px; }
	&.is-size-md { --lnx-modal-width: 560px; }
	&.is-size-lg { --lnx-modal-width: 800px; }
	&.is-size-full { --lnx-modal-width: 100dvw; }

	/* Drawers: full height on a side, or full width at the bottom */
	&:is(.is-left, .is-right) {
		--lnx-modal-width: var(--lnx-drawer-width, 360px);

		height: 100dvh;
		max-height: 100dvh;
		max-width: min(var(--lnx-modal-max-width, 100dvw), 100dvw);
		border-radius: 0;
		border-block: none;
	}

	&.is-left {
		margin: 0 auto 0 0;
		border-left: none;
	}

	&.is-right {
		margin: 0 0 0 auto;
		border-right: none;
	}

	&.is-bottom {
		--lnx-modal-width: 100dvw;

		margin: auto 0 0;
		max-width: 100dvw;
		max-height: 90dvh;
		border-radius: var(--lnx-surface-radius) var(--lnx-surface-radius) 0 0;
		border-bottom: none;
	}

	&.is-size-full:not(.is-bottom) {
		height: 100dvh;
		max-width: 100dvw;
		max-height: 100dvh;
		border-radius: 0;
	}

	&::backdrop {
		background: var(--lnx-modal-backdrop, rgba(0, 0, 0, 0.5));
	}

	&.is-backdrop-clickable::backdrop {
		cursor: pointer;
	}

	header {
		position: sticky;
		top: 0;
		z-index: 1;
		background: inherit;
		padding: var(--lnx-spacing-4) 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: var(--lnx-spacing-2);

		h2 {
			display: flex;
			align-items: center;
			gap:var(--lnx-spacing-2);
		}

		.header-content {
			flex: 1;
			min-width: 0;
		}

		.btn-close {
			margin-left: auto;
			margin-right: calc(-1 * var(--lnx-spacing-2));
			color: var(--lnx-color-text);
		}
	}

	footer {
		position: sticky;
		bottom: 0;
		background: inherit;
		border-top: 1px solid var(--lnx-color-divider);
		padding: var(--lnx-spacing-4) 0;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		gap: var(--lnx-spacing-2);
		margin-top: auto;
	}
}

.v-enter-active,
.v-leave-active {
	transition: opacity 0.2s ease, translate 0.25s ease;
}

.v-enter-from,
.v-leave-to {
	opacity: 0;

	&.is-left { translate: -100% 0; }
	&.is-right { translate: 100% 0; }
	&.is-bottom { translate: 0 100%; }
}

@media (prefers-reduced-motion: reduce) {
	.v-enter-active,
	.v-leave-active {
		transition: opacity 0.2s ease;
	}
}
</style>
