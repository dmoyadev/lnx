export type ValueOf<T> = T[keyof T];

/* Only null and undefined mean "no value": '' and 0 are values that can be chosen, like an "All" option */
export function isEmpty(value: unknown): value is null | undefined {
	return value === null || value === undefined;
}

export function normalizeString(str: string) {
	return str
		.normalize('NFD') // Normalize to decompose combined letters into a letter and diacritic
		.replace(/[\u0300-\u036f]/g, '') // Remove diacritics
		.toLowerCase(); // Convert to lowercase
}

export interface OutOfView {
	top: boolean;
	bottom: boolean;
	left: boolean;
	right: boolean;
	any: boolean;
	all: boolean;
}

/**
 * Returns an object indicating where the element passed is out of the viewport.
 * @param element
 */
export function isOutOfViewport(element: HTMLElement): OutOfView {
	if(!element) {
		return {
			top: false,
			bottom: false,
			left: false,
			right: false,
			any: false,
			all: false,
		};
	}

	// Get element's bounding
	const bounding = element.getBoundingClientRect();

	// Check if it's out of the viewport on each side
	const out: OutOfView = {} as OutOfView;
	out.top = bounding.top < 0;
	out.left = bounding.left < 0;
	out.bottom = bounding.bottom > (window.innerHeight || document.documentElement.clientHeight);
	out.right = bounding.right > (window.innerWidth || document.documentElement.clientWidth);
	out.any = out.top || out.left || out.bottom || out.right;
	out.all = out.top && out.left && out.bottom && out.right;
	return out;
}

// #region ControlSize
export const CONTROL_SIZES = {
	SM: 'sm',
	MD: 'md',
	LG: 'lg',
} as const;
export type ControlSize = ValueOf<typeof CONTROL_SIZES>;
// #endregion ControlSize

/* Whether a pointer event on a modal dialog landed on its backdrop: those target the dialog itself, outside its box */
function isOnBackdrop(event: MouseEvent) {
	const dialog = event.currentTarget as HTMLElement;
	if(event.target !== dialog) { return false; }
	const rect = dialog.getBoundingClientRect();
	return event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
}

/**
 * Listeners for a modal dialog that close it with a click on the backdrop.
 * The press must start there too, so selecting text inside and releasing outside doesn't close it
 */
export function backdropListeners(close: () => void) {
	let pressedOnBackdrop = false;
	return {
		onPointerdown: (event: PointerEvent) => { pressedOnBackdrop = isOnBackdrop(event); },
		onClick: (event: MouseEvent) => {
			if(pressedOnBackdrop && isOnBackdrop(event)) { close(); }
			pressedOnBackdrop = false;
		},
	};
}

/* Shows an element with popover="manual" in the top layer, above modal dialogs, where the browser supports it */
export function showInTopLayer(element: Element | null | undefined) {
	if(element instanceof HTMLElement && element.isConnected && 'showPopover' in element && !element.matches(':popover-open')) {
		element.showPopover();
	}
}

/* Where to teleport floating content: inside the open modal dialog, so it isn't inert, or the body */
export function floatingTarget(from: Element | null | undefined): string | HTMLElement {
	return (from?.closest('dialog[open]') as HTMLElement | null) ?? 'body';
}
