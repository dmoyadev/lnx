<script setup lang="ts">
import { computed, getCurrentInstance, ref, useAttrs } from 'vue';
import { useLnxConfig } from '../config';
import type { ControlSize } from '../helpers';
import { LnxSpinner } from '../spinner';
import type {
	ButtonVariant,
	ButtonMode,
	ButtonShape,
} from './types';
import {
	BUTTON_VARIANTS,
	BUTTON_MODES,
	BUTTON_SHAPES,
} from './types';

const props = withDefaults(defineProps<{
	variant?: ButtonVariant; /* Applies different palette of colors */
	mode?: ButtonMode; /* Display mode. Recommended for changing the importance */
	shape?: ButtonShape; /* Reimagines how it\'s built */
	size?: ControlSize; /* Height of the button: sm, md or lg. Same as the lnx-size-* classes */
	href?: string; /* Converts the button in an anchor tag with the given URL */
	to?: string | object; /* Converts the button in a link of the router (the `linkComponent` of createLnx, RouterLink or a plain <a>). If `href` is set, this is ignored. */
	isLoading?: boolean; /* When loading, it is disabled and shows a spinner, or the `loading` slot, over its content */
	isBlock?: boolean; /* Indicates if the button should take the full width of its container */
}>(), {
	variant: BUTTON_VARIANTS.PRIMARY,
	mode: BUTTON_MODES.SOLID,
	shape: BUTTON_SHAPES.NORMAL,
	size: undefined,
	href: undefined,
	to: undefined,
});

defineSlots<{
	default(): unknown; /* Actual content of the button */
	loading(): unknown; /* Displayed content when the button is loading. Defaults to a spinner */
	prefix(): unknown; /* Icon that should be prefixed to the content */
	suffix(): unknown; /* Icon that should be suffixed to the content */
}>();

// Attributes are bound by hand below, once, so listeners like @click don't run twice
defineOptions({ inheritAttrs: false });

const $attrs = useAttrs();
const config = useLnxConfig();
const appComponents = getCurrentInstance()?.appContext.components ?? {};

const hasDisabledAttr = computed(() => 'disabled' in $attrs && $attrs.disabled !== false && $attrs.disabled !== undefined && $attrs.disabled !== null);
const isDisabled = computed(() => props.isLoading || hasDisabledAttr.value);

/* Without a router, a string `to` still works as a plain link */
const linkComponent = computed(() => config.linkComponent ?? appComponents.RouterLink ?? 'a');
const tag = computed(() => {
	if(props.href) { return 'a'; }
	if(props.to) { return linkComponent.value; }
	return 'button';
});

/* Each tag only gets the attributes it understands */
const bindings = computed(() => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const { type, disabled, ...attrs } = $attrs;
	if(tag.value === 'button') {
		// A <button> inside a form submits it unless told otherwise: only an explicit type="submit" should
		return {
			...attrs,
			type: (type as string | undefined) ?? 'button',
			disabled: hasDisabledAttr.value,
			// While loading it keeps the focus, so it's only marked as disabled and its clicks are stopped below
			'aria-disabled': (props.isLoading && !hasDisabledAttr.value) || undefined,
		};
	}

	const link = {
		...attrs,
		'aria-disabled': isDisabled.value || undefined,
		// Out of the tab order, and a disabled <a> has no href so it goes nowhere
		tabindex: isDisabled.value ? -1 : attrs.tabindex,
	};
	// An <a> without href loses its role, so it's given back
	const role = isDisabled.value ? 'link' : attrs.role;
	if(props.href) { return {
		...link,
		role,
		href: isDisabled.value ? undefined : props.href, 
	}; }
	if(tag.value === 'a') { return {
		...link,
		role,
		href: isDisabled.value || typeof props.to !== 'string' ? undefined : props.to, 
	}; }
	return {
		...link,
		to: props.to, 
	};
});

/* A router link can't drop its `to`, so its click is stopped before the router sees it */
function blockDisabledClick(event: MouseEvent) {
	if(isDisabled.value) {
		event.preventDefault();
		event.stopImmediatePropagation();
	}
}

/* Ripple effect: a circle that grows from the click */
const RIPPLE_DURATION = 600;
const ripples = ref<{ id: number; x: number; y: number; size: number }[]>([]);
let rippleId = 0;
function createRippleEffect(event: MouseEvent) {
	const button = event.currentTarget as HTMLElement | null;
	if(!button || isDisabled.value) { return; }

	const rect = button.getBoundingClientRect();
	const size = Math.max(rect.width, rect.height);
	const ripple = {
		id: ++rippleId,
		x: event.clientX - rect.left - size / 2,
		y: event.clientY - rect.top - size / 2,
		size, 
	};
	ripples.value = [ripple];
	setTimeout(() => { ripples.value = ripples.value.filter(item => item.id !== ripple.id); }, RIPPLE_DURATION);
}
</script>

<template>
	<component
		:is="tag"
		v-bind="bindings"
		:aria-busy="isLoading || undefined"
		:class="[
			`button-variant-${variant}`,
			`button-mode-${mode}`,
			`button-shape-${shape}`,
			size && `lnx-size-${size}`,
			{
				'is-block': isBlock,
				'is-disabled': isDisabled,
				'is-loading': isLoading,
			},
		]"
		@click.capture="blockDisabledClick"
		@click="createRippleEffect"
	>
		<span
			v-if="isLoading"
			class="loading-content"
		>
			<slot name="loading">
				<LnxSpinner :label="config.texts.loading" />
			</slot>
		</span>

		<slot name="prefix" />

		<slot />

		<slot name="suffix" />

		<span
			v-for="ripple in ripples"
			:key="ripple.id"
			class="ripple"
			aria-hidden="true"
			:style="{ left: `${ripple.x}px`, top: `${ripple.y}px`, width: `${ripple.size}px`, height: `${ripple.size}px` }"
		/>
	</component>
</template>

<style scoped lang="scss">
@use 'sass:color';

button,
a {
	--lnx-button-content-gap: var(--lnx-spacing-2); /* Separation between elements inside the button */
	--lnx-button-border: var(--lnx-control-border-width) solid;
	--lnx-button-border-color: var(--lnx-color-border);
	--lnx-button-border-radius: var(--lnx-control-radius);
	--lnx-button-box-shadow: var(--lnx-elevation-2);
	--lnx-button-background: var(--lnx-color-bg);
	--lnx-button-color: var(--lnx-color-text); /* Text color */
	--lnx-button-padding: 0 var(--lnx-control-padding-x);
	--lnx-button-size: var(--lnx-control-height);

	position: relative; /* Required for the ripple effect */
	overflow: hidden; /* Required for the ripple effect */
	flex-shrink: 0; /* overflow: hidden lets flex squeeze it below its content, cutting the text */
	cursor: pointer;
	display: inline-flex;
	align-items: center;
	justify-content: center;
	gap: var(--lnx-button-content-gap);
	text-align: center;
	border: var(--lnx-button-border);
	border-radius: var(--lnx-button-border-radius);

	background: var(--lnx-button-background);
	color: var(--lnx-button-color);
	border-color: var(--lnx-button-border-color);

	min-height: var(--lnx-button-size);
	padding: var(--lnx-button-padding);
	font-size: var(--lnx-control-font-size);

	&:hover:not(.is-disabled):not(.button-mode-clear, .button-mode-link) {
		box-shadow: var(--lnx-button-box-shadow);
	}

	&.button-variant- {
		&primary {
			--lnx-button-tone: var(--lnx-color-primary);
			--lnx-button-text-tone: var(--lnx-color-primary-text);
			--lnx-button-background: var(--lnx-color-primary);
			--lnx-button-color: var(--lnx-color-primary-accent);
			--lnx-button-border-color: var(--lnx-color-primary);
		}

		&grayscale {
			--lnx-button-tone: var(--lnx-color-text);
			--lnx-button-border-color: var(--lnx-color-border);
		}

		&danger {
			--lnx-button-tone: var(--lnx-color-danger);
			--lnx-button-text-tone: var(--lnx-color-danger-text);
			--lnx-button-background: var(--lnx-color-danger);
			--lnx-button-color: var(--lnx-color-danger-accent);
			--lnx-button-border-color: var(--lnx-color-danger);
		}

		&warning {
			--lnx-button-tone: var(--lnx-color-warning);
			--lnx-button-text-tone: var(--lnx-color-warning-text);
			--lnx-button-background: var(--lnx-color-warning);
			--lnx-button-color: var(--lnx-color-warning-accent);
			--lnx-button-border-color: var(--lnx-color-warning);
		}

		&success {
			--lnx-button-tone: var(--lnx-color-success);
			--lnx-button-text-tone: var(--lnx-color-success-text);
			--lnx-button-background: var(--lnx-color-success);
			--lnx-button-color: var(--lnx-color-success-accent);
			--lnx-button-border-color: var(--lnx-color-success);
		}

		&info {
			--lnx-button-tone: var(--lnx-color-info);
			--lnx-button-text-tone: var(--lnx-color-info-text);
			--lnx-button-background: var(--lnx-color-info);
			--lnx-button-color: var(--lnx-color-info-accent);
			--lnx-button-border-color: var(--lnx-color-info);
		}
	}

	&.button-mode- {
		&outline {
			--lnx-button-background: none;

			&.button-variant- {
				&primary {
					--lnx-button-color: var(--lnx-color-primary-text);
				}

				&danger {
					--lnx-button-color: var(--lnx-color-danger-text);
				}

				&warning {
					--lnx-button-color: var(--lnx-color-warning-text);
				}

				&success {
					--lnx-button-color: var(--lnx-color-success-text);
				}

				&info {
					--lnx-button-color: var(--lnx-color-info-text);
				}
			}
		}

		/* Tinted background and text in the color of the variant */
		&soft {
			--lnx-button-background: color-mix(in srgb, var(--lnx-button-tone) 14%, transparent);
			--lnx-button-color: var(--lnx-button-text-tone, var(--lnx-button-tone));
			--lnx-button-border-color: transparent;

			&:hover:not(.is-disabled) {
				--lnx-button-background: color-mix(in srgb, var(--lnx-button-tone) 22%, transparent);
				box-shadow: none;
			}
		}

		&clear {
			--lnx-button-border-color: transparent;
			--lnx-button-background: none;

			&:hover:not(.is-disabled) {
				opacity: .8;
			}

			&.button-variant- {
				&primary {
					--lnx-button-color: var(--lnx-color-primary-text);
				}

				&danger {
					--lnx-button-color: var(--lnx-color-danger-text);
				}

				&warning {
					--lnx-button-color: var(--lnx-color-warning-text);
				}

				&success {
					--lnx-button-color: var(--lnx-color-success-text);
				}

				&info {
					--lnx-button-color: var(--lnx-color-info-text);
				}
			}
		}

		&link {
			--lnx-button-border-color: transparent;
			--lnx-button-background: none;

			&:hover:not(.is-disabled) {
				text-decoration: underline;
			}

			&.button-variant- {
				&primary {
					--lnx-button-color: var(--lnx-color-primary-text);
				}

				&danger {
					--lnx-button-color: var(--lnx-color-danger-text);
				}

				&warning {
					--lnx-button-color: var(--lnx-color-warning-text);
				}

				&success {
					--lnx-button-color: var(--lnx-color-success-text);
				}

				&info {
					--lnx-button-color: var(--lnx-color-info-text);
				}
			}
		}
	}

	&.button-shape- {
		&icon,
		&circle {
			--lnx-button-padding: var(--lnx-spacing-0);
			width: var(--lnx-button-size);
			max-width: var(--lnx-button-size);
			height: var(--lnx-button-size);
			max-height: var(--lnx-button-size);
		}

		&circle {
			border-radius: 50%;
		}
	}

	&.is-block {
		width: 100%;
		flex: 1;
		display: flex;
	}

	&.is-disabled {
		cursor: not-allowed;
		pointer-events: none;
		opacity: 0.5;
	}

	&.is-loading {
		opacity: 1;
		cursor: progress;

		.loading-content {
			position: absolute;
			inset: 0;
			display: flex;
			align-items: center;
			justify-content: center;
			color: var(--lnx-button-color);
		}

		/* The loading content covers the regular one, which keeps its space so the size doesn't change */
		color: transparent; /* Bare text in the default slot isn't an element, so it can't be hidden below */

		> *:not(.loading-content) {
			visibility: hidden;
		}
	}

	.ripple {
		position: absolute;
		border-radius: 50%;
		transform: scale(0);
		animation: ripple v-bind('`${RIPPLE_DURATION}ms`') linear;
		background-color: rgba(255, 255, 255, .3);
		pointer-events: none;

		@media (prefers-reduced-motion: reduce) {
			display: none;
		}
	}
}

@keyframes ripple {
	to {
		transform: scale(4);
		opacity: 0;
	}
}
</style>