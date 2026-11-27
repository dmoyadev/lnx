// #region MenuItem
export interface MenuItem {
	label?: string; /* Text of the item */
	sublabel?: string; /* Secondary text under the label */
	icon?: string; /* Iconify icon before the label */
	shortcut?: string; /* A keyboard shortcut shown at the end, like 'mod+d'. It's only a hint: register it with useShortcut */
	danger?: boolean; /* A destructive action, in red */
	disabled?: boolean; /* Can't be selected */
	type?: 'item' | 'divider' | 'header'; /* An action, a line between groups, or the title of a group */
}
// #endregion MenuItem

/* What the trigger slot receives to open and close the menu */
export interface MenuApi {
	isOpen: boolean;
	open: () => void;
	close: () => void;
	toggle: () => void;
}
