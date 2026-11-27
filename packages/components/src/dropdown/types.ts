import { ValueOf } from '../helpers';

// #region DropdownWidth
export const DROPDOWN_WIDTHS = {
	ANCHOR: 'anchor', // As wide as the element that opens it
	MIN_ANCHOR: 'min-anchor', // At least as wide as that element, wider if the content needs it
	CONTENT: 'content', // The natural width of its content
} as const;
export type DropdownWidth = ValueOf<typeof DROPDOWN_WIDTHS>;
// #endregion DropdownWidth

// #region DropdownPlacement
export const DROPDOWN_PLACEMENTS = {
	BOTTOM_START: 'bottom-start',
	BOTTOM: 'bottom',
	BOTTOM_END: 'bottom-end',
	TOP_START: 'top-start',
	TOP: 'top',
	TOP_END: 'top-end',
} as const;
export type DropdownPlacement = ValueOf<typeof DROPDOWN_PLACEMENTS>;
// #endregion DropdownPlacement
