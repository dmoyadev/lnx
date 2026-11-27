import { App, AppContext, Component, computed, getCurrentInstance, inject, InjectionKey, markRaw, reactive } from 'vue';
import { addIcon, type IconifyIcon } from 'iconify-icon';

// #region LnxTexts
export interface LnxTexts {
	search: string; /* Placeholder of the search box in a select */
	notFound: string; /* Shown in a select when the search matches no option */
	today: string; /* Button of the date picker that selects today */
	close: string; /* Accessible label of close buttons */
	clear: string; /* Accessible label of the buttons that clear a field */
	remove: string; /* Accessible label of the button that removes a chip */
	confirm: string; /* Default confirm button of a confirmation */
	cancel: string; /* Default cancel button of a confirmation */
	undo: string; /* Undo button of a toast */
	undone: string; /* Toast shown after undoing */
	undoFailed: string; /* Toast shown when undoing fails */
	loading: string; /* Accessible label of loading states */
	shortcuts: string; /* Title of the keyboard shortcuts sheet */
	undoLast: string; /* Description of the shortcut that undoes the last action */
	showPassword: string; /* Accessible label of the button that shows the password of an input */
	digit: string; /* Accessible label of each box of an OTP input, followed by its number */
	chooseDate: string; /* Accessible label of the calendar of a date picker */
	previousMonth: string; /* Accessible label of the calendar buttons that change the month */
	nextMonth: string;
	previousYear: string; /* Accessible label of the calendar buttons that change the year */
	nextYear: string;
	previousYears: string; /* Accessible label of the calendar buttons that jump {n} years */
	nextYears: string;
}
// #endregion LnxTexts

// #region LnxOptions
export interface LnxOptions {
	locale?: string; /* Used by Intl for month and weekday names, the first day of the week and the date format */
	texts?: Partial<LnxTexts>; /* Texts that Intl can't give */
	onUndoError?: (error: unknown) => void; /* Called when the undo action of a toast throws */
	messages?: Record<string, Partial<LnxTexts>>; /* Texts per locale, picked when `locale` changes ('es' also serves 'es-ES') */
	linkComponent?: string | Component; /* Renders buttons with `to`, like NuxtLink. Defaults to the app's RouterLink, or a plain <a> */
	icons?: Record<string, IconifyIcon | string>; /* Custom icons for LnxIcon, as Iconify data or an SVG string. Use a prefix: 'app:logo' */
}
// #endregion LnxOptions

export const DEFAULT_TEXTS: LnxTexts = {
	search: 'Search...',
	notFound: 'Not found',
	today: 'Today',
	close: 'Close',
	clear: 'Clear',
	remove: 'Remove',
	confirm: 'Confirm',
	cancel: 'Cancel',
	undo: 'Undo',
	undone: 'Undone',
	undoFailed: 'Could not undo',
	loading: 'Loading',
	shortcuts: 'Keyboard shortcuts',
	undoLast: 'Undo the last action',
	showPassword: 'Show password',
	digit: 'Digit',
	chooseDate: 'Choose a date',
	previousMonth: 'Previous month',
	nextMonth: 'Next month',
	previousYear: 'Previous year',
	nextYear: 'Next year',
	previousYears: 'Previous {n} years',
	nextYears: 'Next {n} years',
};

const EN_MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const EN_MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const EN_WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const EN_WEEKDAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const LNX_CONFIG_KEY: InjectionKey<LnxOptions> = Symbol('lnx-config');

/* The installed config, for code that runs outside a component, like `toast()` */
let globalOptions: LnxOptions = reactive({});
let globalAppContext: AppContext | null = null;

/* Registers custom icons; an SVG string is turned into Iconify data from its viewBox and inner markup */
function registerIcons(icons: Record<string, IconifyIcon | string>) {
	for (const [name, icon] of Object.entries(icons)) {
		if(typeof icon !== 'string') { addIcon(name, icon); continue; }
		const [, , , width = '24', height = '24'] = icon.match(/viewBox=["']\s*([\d.-]+)[\s,]+([\d.-]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/) ?? [];
		const body = icon.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
		addIcon(name, {
			body,
			width: Number(width),
			height: Number(height), 
		});
	}
}

/**
 * Sets the language, texts, link component and custom icons of every component in the app.
 * The returned `options` are reactive: change them at runtime (like `lnx.options.locale = 'es'`) and every component follows
 * @example app.use(createLnx({ locale: 'es', texts: { search: 'Buscar...' } }))
 */
export function createLnx(initialOptions: LnxOptions = {}) {
	// A component object must not become reactive
	if(typeof initialOptions.linkComponent === 'object') { markRaw(initialOptions.linkComponent); }
	const options = reactive(initialOptions) as LnxOptions;
	if(options.icons) { registerIcons(options.icons); }

	return {
		options,
		install(app: App) {
			globalOptions = options;
			globalAppContext = app._context;
			app.provide(LNX_CONFIG_KEY, options);
		},
	};
}

/* Changes the installed config at runtime, like the language when the user switches it */
export function setLnxOptions(patch: Partial<LnxOptions>) {
	if(patch.icons) { registerIcons(patch.icons); }
	if(typeof patch.linkComponent === 'object') { markRaw(patch.linkComponent); }
	Object.assign(globalOptions, patch);
}

/* The app context of the app that installed `createLnx`, to mount hosts like the toaster on demand */
export function getLnxAppContext() {
	return globalAppContext;
}

function capitalize(text: string, locale: string) {
	return text.charAt(0).toLocaleUpperCase(locale) + text.slice(1);
}

function names(locale: string, count: number, toDate: (i: number) => Date, options: Intl.DateTimeFormatOptions) {
	const format = new Intl.DateTimeFormat(locale, {
		...options,
		timeZone: 'UTC', 
	});
	return Array.from({ length: count }, (_, i) => capitalize(format.format(toDate(i)), locale));
}

function firstDayOf(locale: string) {
	try {
		const intlLocale = new Intl.Locale(locale) as Intl.Locale & { getWeekInfo?: () => { firstDay: number }; weekInfo?: { firstDay: number } };
		const firstDay = intlLocale.getWeekInfo?.().firstDay ?? intlLocale.weekInfo?.firstDay;
		// Intl counts from 1 (Monday) to 7 (Sunday), the calendar from 0 (Sunday)
		return firstDay === undefined ? 1 : firstDay % 7;
	} catch {
		return 1;
	}
}

export type LnxConfig = ReturnType<typeof resolve>;

const cache = new WeakMap<LnxOptions, LnxConfig>();
function resolve(options: LnxOptions) {
	const { locale, messages } = options;
	const localeTexts = locale && messages ? messages[locale] ?? messages[locale.split('-')[0]!] : undefined;
	const month = (i: number) => new Date(Date.UTC(2021, i, 1));
	// 3 January 2021 was a Sunday
	const weekday = (i: number) => new Date(Date.UTC(2021, 0, 3 + i));

	return {
		locale,
		texts: {
			...DEFAULT_TEXTS,
			...localeTexts,
			...options.texts, 
		} as LnxTexts,
		onUndoError: options.onUndoError,
		linkComponent: options.linkComponent,
		monthsNames: locale ? names(locale, 12, month, { month: 'long' }) : EN_MONTHS,
		monthsShortNames: locale ? names(locale, 12, month, { month: 'short' }) : EN_MONTHS_SHORT,
		weekDaysNames: locale ? names(locale, 7, weekday, { weekday: 'short' }) : EN_WEEKDAYS_SHORT,
		weekDaysLongNames: locale ? names(locale, 7, weekday, { weekday: 'long' }) : EN_WEEKDAYS,
		firstDayOfWeek: locale ? firstDayOf(locale) : 1,
		/* How a date is shown in a field, or undefined to keep the library format */
		showFormat: locale ? (date: Date) => date.toLocaleDateString(locale, { timeZone: 'UTC' }) : undefined,
	};
}

/* The global config merged with the defaults, outside components. Reading it inside a render or computed tracks changes */
export function getLnxConfig(options: LnxOptions = globalOptions): LnxConfig {
	let config = cache.get(options);
	if(!config) {
		const resolved = computed(() => resolve(options));
		config = new Proxy({} as LnxConfig, { get: (_, key) => resolved.value[key as keyof LnxConfig] });
		cache.set(options, config);
	}
	return config;
}

/* The config of the app, merged with the defaults */
export function useLnxConfig(): LnxConfig {
	const options = getCurrentInstance() ? inject(LNX_CONFIG_KEY, null) : null;
	// Plain objects provided by hand still work, they just don't react to changes
	return getLnxConfig(options ?? globalOptions);
}
