import type { ButtonVariant } from '../button';

// #region ToastOptions
export interface ToastOptions {
	variant?: ButtonVariant; /* Color and icon. By default, grayscale */
	duration?: number; /* Milliseconds it stays. By default 4s, and until it's closed for danger and with an action or undo. Infinity keeps it until it's closed */
	undo?: () => unknown; /* Shows an undo button, also with ⌘Z or Ctrl+Z. It can return a promise */
	title?: string; /* A bold line above the message */
	action?: ToastAction; /* A button of your own, like 'View' or 'Retry'. The toast closes when it's clicked */
}

export interface ToastAction {
	label: string; /* Text of the button */
	run: () => unknown; /* What it does. It can return a promise */
}

export const TOASTER_PLACEMENTS = {
	TOP: 'top',
	TOP_LEFT: 'top-left',
	TOP_RIGHT: 'top-right',
	BOTTOM: 'bottom',
	BOTTOM_LEFT: 'bottom-left',
	BOTTOM_RIGHT: 'bottom-right',
} as const;
export type ToasterPlacement = typeof TOASTER_PLACEMENTS[keyof typeof TOASTER_PLACEMENTS];
// #endregion ToastOptions

// #region Toast
export interface Toast extends ToastOptions {
	id: number;
	message: string;
	variant: ButtonVariant;
	duration: number;
}
// #endregion Toast
