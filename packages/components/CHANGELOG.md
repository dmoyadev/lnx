# Changelog
> Repo: https://github.com/dmoyadev/lnx
>
> More info about the changelog: https://github.com/cookpete/auto-changelog

Here new features, changes in the UI/UX, bug fixes, refactors and new documentation added will be registered.

## [v0.12.1](https://github.com/dmoyadev/lnx/compare/v0.12.0...v0.12.1)

<small>📅 Released on: 11 December 2026</small>

- 🐛 [`[confirm]`](https://lnx.dmoya.dev/components/confirm) Avoid a duplicate confirm host after one is removed before it finishes mounting [`17a2b1a`](https://github.com/dmoyadev/lnx/commit/17a2b1ab8a0e20d035b8ab9a428adae2429cbd73) <small>Daniel Moya</small>
- 🐛 [`[toaster]`](https://lnx.dmoya.dev/components/toaster) Avoid a duplicate toaster after one is removed before it finishes mounting [`990b5fd`](https://github.com/dmoyadev/lnx/commit/990b5fd2472885135b7cd33a185acfa208a2a8dd) <small>Daniel Moya</small>
- 🐛 [`[tabs]`](https://lnx.dmoya.dev/components/tabs) Avoid an error when the tab bar is missing or the browser has no ResizeObserver [`bc00207`](https://github.com/dmoyadev/lnx/commit/bc00207bf5ead317014be35043e2b010a59daab1) <small>Daniel Moya</small>
- 🐛 [`[dropdown]`](https://lnx.dmoya.dev/components/dropdown) Avoid an error when a dropdown or select is removed before it finishes mounting [`f6ce5e3`](https://github.com/dmoyadev/lnx/commit/f6ce5e309d127bb5193c291ce2e4d4932be5d1eb) <small>Daniel Moya</small>

## [v0.12.0](https://github.com/dmoyadev/lnx/compare/v0.11.0...v0.12.0)

<small>📅 Released on: 27 November 2026</small>

- ⚠️ [`[dropdown]`](https://lnx.dmoya.dev/components/dropdown) Size the trigger to its content unless is-block, and add v-model:open, placements and a trigger slot shown above modals [`0febefe`](https://github.com/dmoyadev/lnx/commit/0febefe1d465c5c4ccfa27bf33e7bbab8a0406d0) <small>Daniel Moya</small>
- ⚠️ [`[themes]`](https://lnx.dmoya.dev/components/themes) Rename the control height variables to -sm, -md and -lg and add the lnx-size-sm, -md and -lg classes [`57f9e69`](https://github.com/dmoyadev/lnx/commit/57f9e6959164b21cf1bd550ca1cddd93806a8b3f) <small>Daniel Moya</small>
- ⚠️ [`[themes]`](https://lnx.dmoya.dev/components/themes) Make headings, small text and the base font size opt-in with the lnx-typography class [`a4eb373`](https://github.com/dmoyadev/lnx/commit/a4eb3736f7ad1d535c4ef3dca5af19f909a96e97) <small>Daniel Moya</small>
- ⚠️ [`[themes]`](https://lnx.dmoya.dev/components/themes) Ship base.css inside @layer lnx so the app's own styles win over it without !important [`9f1604c`](https://github.com/dmoyadev/lnx/commit/9f1604cccce7627779d39f45dcec75c61de68b2a) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Add the showcase to every component page [`9bf63f6`](https://github.com/dmoyadev/lnx/commit/9bf63f668a1ae5add475f403f8c84c371bb9f6e5) <small>Daniel Moya</small>
- ♿ [`[themes]`](https://lnx.dmoya.dev/components/themes) Meet WCAG 2.2 AA with readable colors, visible focus, a keyboard calendar and names for screen readers [`0c9e441`](https://github.com/dmoyadev/lnx/commit/0c9e441550011dcc5fd334dfb52e637bcf2e510f) <small>Daniel Moya</small>
- 🔧 [`[docs]`](https://lnx.dmoya.dev/components/docs) Make Iberian the default theme of the docs [`c525362`](https://github.com/dmoyadev/lnx/commit/c525362f2344e495f28d146d4cb16cfb1c320fb6) <small>Daniel Moya</small>
- 💄 [`[docs]`](https://lnx.dmoya.dev/components/docs) Redraw the homepage lynx as a cute lynx with ruff, muzzle and ear tufts [`28045a4`](https://github.com/dmoyadev/lnx/commit/28045a4650eb65c5e58d592e5c17979c0e61c27c) <small>Daniel Moya</small>
- 💄 [`[docs]`](https://lnx.dmoya.dev/components/docs) Revamp the homepage with a live demo, themes, every component alive and the lynx story [`e55abca`](https://github.com/dmoyadev/lnx/commit/e55abcad29f3a7bdea49dd904b4a34445a4b81f4) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Add the 0.12 migration guide and the Nuxt, dark mode and size setup to get started [`f973f3c`](https://github.com/dmoyadev/lnx/commit/f973f3cf390dae7ca287b86dccd81c50c2847c99) <small>Daniel Moya</small>
- ✨ [`[nuxt]`](https://lnx.dmoya.dev/components/nuxt) Add the lnxjs-components/nuxt module to auto-import the components, add the styles and link with NuxtLink [`7db6069`](https://github.com/dmoyadev/lnx/commit/7db6069c6ee3ec0374facb9b7dd0b666fd9ff9cb) <small>Daniel Moya</small>
- ✨ [`[menu]`](https://lnx.dmoya.dev/components/menu) Add LnxMenu for a list of actions that opens from a button, with full keyboard navigation [`c2a1182`](https://github.com/dmoyadev/lnx/commit/c2a1182628d722063c128efc0ea4955cfc12a001) <small>Daniel Moya</small>
- ✨ [`[popover]`](https://lnx.dmoya.dev/components/popover) Add LnxPopover for interactive content next to the element that opens it [`8a9247c`](https://github.com/dmoyadev/lnx/commit/8a9247c556a7ab2c1d88e92c5cca2a3830987995) <small>Daniel Moya</small>
- ✨ [`[tooltip]`](https://lnx.dmoya.dev/components/tooltip) Add LnxTooltip for a short hint on hover or focus, with an optional keyboard shortcut [`267a8ca`](https://github.com/dmoyadev/lnx/commit/267a8cafc751b0b2624781b84390cf351cf1ddc3) <small>Daniel Moya</small>
- ✨ [`[progress]`](https://lnx.dmoya.dev/components/progress) Add LnxProgress for a bar with how much of a task is done [`c08da96`](https://github.com/dmoyadev/lnx/commit/c08da9676ac1c679b7f3f7eb75464afbb1ca32fd) <small>Daniel Moya</small>
- ✨ [`[divider]`](https://lnx.dmoya.dev/components/divider) Add LnxDivider for a line between groups of content, across or between elements in a row [`cc383c7`](https://github.com/dmoyadev/lnx/commit/cc383c729e72ac715ff67180639db869f6803fc9) <small>Daniel Moya</small>
- ✨ [`[alert]`](https://lnx.dmoya.dev/components/alert) Add LnxAlert for a message inside the page about something people should know [`15fe0a2`](https://github.com/dmoyadev/lnx/commit/15fe0a2927938fb2163338993290affb74c0759f) <small>Daniel Moya</small>
- ✨ [`[card]`](https://lnx.dmoya.dev/components/card) Add LnxCard, also exported as LnxBox, to group content with an optional header and footer [`d6f9b3c`](https://github.com/dmoyadev/lnx/commit/d6f9b3c0c6a3d0931f4535bce8d00bfb5df84996) <small>Daniel Moya</small>
- ✨ [`[chip]`](https://lnx.dmoya.dev/components/chip) Add LnxChip for a value that can be selected, like a filter, or removed, like a tag [`23a7927`](https://github.com/dmoyadev/lnx/commit/23a79277764b97d5b8e19cb2f1c60b77ce24db67) <small>Daniel Moya</small>
- ✨ [`[badge]`](https://lnx.dmoya.dev/components/badge) Add LnxBadge for a short status or count [`a894d88`](https://github.com/dmoyadev/lnx/commit/a894d88f50a65a3b63ea86a40a881240c20bfc7b) <small>Daniel Moya</small>
- ✨ [`[avatar]`](https://lnx.dmoya.dev/components/avatar) Add LnxAvatar with a picture, or the initials when there is none or it fails to load [`0d5548a`](https://github.com/dmoyadev/lnx/commit/0d5548a8bac5c8a58316f7040c114c7e64eadf72) <small>Daniel Moya</small>
- ♻️ [`[date-picker]`](https://lnx.dmoya.dev/components/date-picker) Open and close the calendar through the dropdown's v-model:open, click outside and Escape [`9795876`](https://github.com/dmoyadev/lnx/commit/9795876fd762bf9fbc609e4de921f32098af1ef6) <small>Daniel Moya</small>
- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Make the select a keyboard-friendly combobox with valueProperty, trackBy, a clear button, sizes and an option slot [`b85fab4`](https://github.com/dmoyadev/lnx/commit/b85fab47d2939040d6fb8aac25bde3f8d943d058) <small>Daniel Moya</small>
- ✨ [`[toaster]`](https://lnx.dmoya.dev/components/toaster) Add placements, toast titles and actions and showUndoToast, and show toasts above modal dialogs [`5795546`](https://github.com/dmoyadev/lnx/commit/5795546bb95078460b01d1cfde2faecefc05d47f) <small>Daniel Moya</small>
- ✨ [`[shortcuts]`](https://lnx.dmoya.dev/components/shortcuts) Add sizes and a custom key slot to LnxKbd, Tab and Space labels, and descriptions that follow the language [`c1281a7`](https://github.com/dmoyadev/lnx/commit/c1281a7082b54b691ddb115e36cac3559e2a06b6) <small>Daniel Moya</small>
- ✨ [`[modal]`](https://lnx.dmoya.dev/components/modal) Add v-model:open, sizes, a max width and drawer placements, and stop the page from scrolling behind it [`6744e97`](https://github.com/dmoyadev/lnx/commit/6744e97504821ed34b7cb6eb8a203aad02a8e565) <small>Daniel Moya</small>
- 🐛 [`[confirm]`](https://lnx.dmoya.dev/components/confirm) Only close the confirmation when the press starts and ends on the backdrop, not when selecting text inside [`8af550b`](https://github.com/dmoyadev/lnx/commit/8af550ba3031c4cc4ef8b63121c0a6bc82a003f6) <small>Daniel Moya</small>
- ✨ [`[skeleton]`](https://lnx.dmoya.dev/components/skeleton) Add a card variant and radius, aspect ratio and animated props [`88f2988`](https://github.com/dmoyadev/lnx/commit/88f2988ff30914a90f141a37b0cd256cf2433f9c) <small>Daniel Moya</small>
- ✨ [`[tabs]`](https://lnx.dmoya.dev/components/tabs) Add pills and segmented variants, a size and full width tabs, and move the indicator when the tabs change [`402b66d`](https://github.com/dmoyadev/lnx/commit/402b66d3916c6d52515122e00d82897d35ec4e9c) <small>Daniel Moya</small>
- ✨ [`[radio-group]`](https://lnx.dmoya.dev/components/radio-group) Add an orientation, a size, option descriptions and helper and error messages [`20d9c8e`](https://github.com/dmoyadev/lnx/commit/20d9c8e57bb0e57520901a1a86ee8a7bde3ce140) <small>Daniel Moya</small>
- ✨ [`[switch]`](https://lnx.dmoya.dev/components/switch) Add an error slot with hasError and customValidity, and show a spinner on the thumb while loading [`7c4be4a`](https://github.com/dmoyadev/lnx/commit/7c4be4aeaab4911a5316129670655b79e8a79d62) <small>Daniel Moya</small>
- ✨ [`[checkbox]`](https://lnx.dmoya.dev/components/checkbox) Show a spinner while loading and keep the consumer's aria-describedby with the helper and error [`737eba8`](https://github.com/dmoyadev/lnx/commit/737eba8c3daff3424ce96e7456c60b9a74dd3a6e) <small>Daniel Moya</small>
- ✨ [`[textarea]`](https://lnx.dmoya.dev/components/textarea) Add maxlength, resize and size props [`5d0baff`](https://github.com/dmoyadev/lnx/commit/5d0baffc710abaa49eacc06edaeb610424b82725) <small>Daniel Moya</small>
- ✨ [`[input]`](https://lnx.dmoya.dev/components/input) Add a size prop and a prefix slot, and show a spinner while loading and a labelled clear button [`ff7450d`](https://github.com/dmoyadev/lnx/commit/ff7450d7c5407be6aad1f659f84a8350989ae4ab) <small>Daniel Moya</small>
- ✨ [`[icon]`](https://lnx.dmoya.dev/components/icon) Accept any CSS size, spin, rotate and flip icons, and hide them from screen readers unless they have a label [`7399989`](https://github.com/dmoyadev/lnx/commit/73999896cfa6a61427dbdf1539a220b73d126a68) <small>Daniel Moya</small>
- ✨ [`[button]`](https://lnx.dmoya.dev/components/button) Add a soft mode, a size prop and a spinner while loading, and link through the linkComponent of createLnx [`32f0559`](https://github.com/dmoyadev/lnx/commit/32f0559dbfb4a13d38d4d52239af21780ab3ba92) <small>Daniel Moya</small>
- ✨ [`[spinner]`](https://lnx.dmoya.dev/components/spinner) Add LnxSpinner to show that something is loading, sized and colored like the controls [`3dd87d0`](https://github.com/dmoyadev/lnx/commit/3dd87d076115ad07c085de2188467394711da330) <small>Daniel Moya</small>
- ✨ [`[config]`](https://lnx.dmoya.dev/components/config) Add texts per locale, a link component, custom icons and setLnxOptions to change the config at runtime [`faa4961`](https://github.com/dmoyadev/lnx/commit/faa4961246444c2c60c9bf90a43af2394bf9e64a) <small>Daniel Moya</small>
- 💄 [`[themes]`](https://lnx.dmoya.dev/components/themes) Show the helper message of fields in the muted text color instead of the primary one [`3ce216a`](https://github.com/dmoyadev/lnx/commit/3ce216acb3b7024050d8e51e6f0a0039ab8e5d69) <small>Daniel Moya</small>
- 🐛 [`[themes]`](https://lnx.dmoya.dev/components/themes) Color autofilled fields with the theme instead of a fixed light blue [`6d97888`](https://github.com/dmoyadev/lnx/commit/6d97888b90d437a8a1392429779d09b91a17fad4) <small>Daniel Moya</small>
- ✨ [`[themes]`](https://lnx.dmoya.dev/components/themes) Add the dark and light classes to switch the colors of the whole app or only a part of it [`715c177`](https://github.com/dmoyadev/lnx/commit/715c17784aaaecd0d1eab95704182464dea4ae86) <small>Daniel Moya</small>

## [v0.11.0](https://github.com/dmoyadev/lnx/compare/v0.10.0...v0.11.0)

<small>📅 Released on: 25 November 2026</small>

- ⚠️ [`[themes]`](https://lnx.dmoya.dev/components/themes) Stop loading Google Fonts in base.css and move them to an optional fonts.css [`ac300b2`](https://github.com/dmoyadev/lnx/commit/ac300b27d2d439ce0e39a3f29bfe29ab17162a3f) <small>Daniel Moya</small>
- 🐛 [`[shortcuts]`](https://lnx.dmoya.dev/components/shortcuts) Ignore keydown events with no key, which browsers' autofill dispatches [`5f4f672`](https://github.com/dmoyadev/lnx/commit/5f4f672d224f2492bf117645b4ef54a56ada594b) <small>Daniel Moya</small>

## [v0.10.0](https://github.com/dmoyadev/lnx/compare/v0.9.0...v0.10.0)

<small>📅 Released on: 10 November 2026</small>

- ⚠️ [`[button]`](https://lnx.dmoya.dev/components/button) Render buttons as type="button" so they only submit a form with an explicit type="submit" [`b334071`](https://github.com/dmoyadev/lnx/commit/b334071b4b985f319a1c256e813bb858f59aa44e) <small>Daniel Moya</small>
- ✨ [`[themes]`](https://lnx.dmoya.dev/components/themes) Add lnx-size-small and lnx-size-large classes to resize a control or every control inside a container [`f5ee06a`](https://github.com/dmoyadev/lnx/commit/f5ee06ac8af9c9c797db3ffa7630085b71b914e4) <small>Daniel Moya</small>
- ✨ [`[switch]`](https://lnx.dmoya.dev/components/switch) Add LnxSwitch to turn a setting on or off, with the label at the start or the end and a loading thumb [`5088b04`](https://github.com/dmoyadev/lnx/commit/5088b04724756c2c74e6703d6b8b01356f6bd161) <small>Daniel Moya</small>
- ✨ [`[tabs]`](https://lnx.dmoya.dev/components/tabs) Add LnxTabs with keyboard navigation, a sliding indicator, panels per slot and tabs that follow the route [`30b4ec6`](https://github.com/dmoyadev/lnx/commit/30b4ec673a19cd3f504ef11f09279f9deab46fd2) <small>Daniel Moya</small>
- ✨ [`[radio-group]`](https://lnx.dmoya.dev/components/radio-group) Add LnxRadioGroup to pick one or several options as chips, a segmented control or a list [`a2d6e5a`](https://github.com/dmoyadev/lnx/commit/a2d6e5af7bc43a35ee54ff0c508a2ae0ffeb6b5f) <small>Daniel Moya</small>
- ✨ [`[textarea]`](https://lnx.dmoya.dev/components/textarea) Add LnxTextarea with auto grow up to a number of rows and a character count [`932d6c1`](https://github.com/dmoyadev/lnx/commit/932d6c1ffb34f5758f798f4b8ed2838f4b91487e) <small>Daniel Moya</small>
- ✨ [`[checkbox]`](https://lnx.dmoya.dev/components/checkbox) Add LnxCheckbox with boolean or array v-model, indeterminate and loading states [`d2f96ce`](https://github.com/dmoyadev/lnx/commit/d2f96cec97b34a514d2fbdc38ecf3b4ef415c962) <small>Daniel Moya</small>
- ✨ [`[toaster]`](https://lnx.dmoya.dev/components/toaster) Add toast, dismiss and undo to show messages that can be undone with a button or mod+z [`768eb68`](https://github.com/dmoyadev/lnx/commit/768eb686c4df58ebea18bd5f254be1edb6b24c68) <small>Daniel Moya</small>
- ✨ [`[shortcuts]`](https://lnx.dmoya.dev/components/shortcuts) Add useShortcut, LnxKbd and LnxShortcutsSheet for keyboard shortcuts that work with KeepAlive [`d5c2894`](https://github.com/dmoyadev/lnx/commit/d5c28947c2ca2642a72793564103c4521b20850d) <small>Daniel Moya</small>
- ✨ [`[confirm]`](https://lnx.dmoya.dev/components/confirm) Add useConfirm to ask for confirmation in a themed dialog instead of window.confirm [`32f96fc`](https://github.com/dmoyadev/lnx/commit/32f96fcc73f5e76c4bf9bbaa648144dbe1924dbc) <small>Daniel Moya</small>
- ✨ [`[skeleton]`](https://lnx.dmoya.dev/components/skeleton) Add LnxSkeleton and the lnx-skeleton and lnx-appear classes for loading states [`5e8cb22`](https://github.com/dmoyadev/lnx/commit/5e8cb2218480212aec5ffddc982949be5b39d592) <small>Daniel Moya</small>
- ✨ [`[date-picker]`](https://lnx.dmoya.dev/components/date-picker) Add value-format iso-date for YYYY-MM-DD values and min/max limits [`5a46b68`](https://github.com/dmoyadev/lnx/commit/5a46b6895166e1fae91f516ec040c65e4d5d464e) <small>Daniel Moya</small>
- ✨ [`[config]`](https://lnx.dmoya.dev/components/config) Add createLnx to set the locale and texts of every component in one place [`673e4af`](https://github.com/dmoyadev/lnx/commit/673e4af12e8d698166c4fdc37422de2b97508f57) <small>Daniel Moya</small>
- 🐛 [`[date-picker]`](https://lnx.dmoya.dev/components/date-picker) Open the calendar at its own width with a new width option on the dropdown [`17c02be`](https://github.com/dmoyadev/lnx/commit/17c02be93f5e30c31d0d148d8f1b4a42255c30f2) <small>Daniel Moya</small>
- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Show '' and 0 as chosen values, only null and undefined are empty [`ab92a52`](https://github.com/dmoyadev/lnx/commit/ab92a52f46a6e9d75a5d55ca28e199c53c9a299b) <small>Daniel Moya</small>
- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Lay the selected option over the input box so it lines up with any label and line height [`ffe9bb5`](https://github.com/dmoyadev/lnx/commit/ffe9bb5884591a842afde847d8f99129377f8045) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Show live components in the home hero and add a theme builder [`3a77467`](https://github.com/dmoyadev/lnx/commit/3a77467740a14c8fb6c26490344344dbc9c4c47c) <small>Daniel Moya</small>
- 💄 [`[button]`](https://lnx.dmoya.dev/components/button) Pulse the button while loading instead of overlaying a spinner on its content [`f82a37a`](https://github.com/dmoyadev/lnx/commit/f82a37a792923ae3b6ee4858bed2d8544528dacc) <small>Daniel Moya</small>
- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Show the v-model value the select starts with [`20804eb`](https://github.com/dmoyadev/lnx/commit/20804ebaf5cb22f444282935f506d8d66ec96636) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Add when-to-use guidance and live examples to every component page [`312461b`](https://github.com/dmoyadev/lnx/commit/312461bbd6c81764f0c798924baec1ea0c445fed) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Show base and theme tokens as visual swatches, scales and type samples [`b35d00f`](https://github.com/dmoyadev/lnx/commit/b35d00fb5fce49865598f747c85fba181117bf3c) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Group components by category in the sidebar, enable previous/next links and list H3s in the outline [`27463eb`](https://github.com/dmoyadev/lnx/commit/27463eb0550857f85153130c44fef06981553ce2) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Generate component API tables from the playground data and add a 0.8 to 0.9 migration guide [`9ca9b96`](https://github.com/dmoyadev/lnx/commit/9ca9b9649ea552a4a5250a4dcb1db490a15a5f1c) <small>Daniel Moya</small>

## [v0.9.0](https://github.com/dmoyadev/lnx/compare/v0.8.0...v0.9.0)

<small>📅 Released on: 2 November 2026</small>

- ⚠️ [`[button]`](https://lnx.dmoya.dev/components/button) Remove the size prop and BUTTON_SIZES in favour of the control variables [`871ca6c`](https://github.com/dmoyadev/lnx/commit/871ca6cdc185e2906b2819dae1707ae5defdce7b) <small>Daniel Moya</small>
- ⚠️ [`[date-picker]`](https://lnx.dmoya.dev/components/date-picker) Remove the size prop in favour of the control variables [`b16dc76`](https://github.com/dmoyadev/lnx/commit/b16dc760590eccd92869f861c1e40d83dd60e8bc) <small>Daniel Moya</small>
- ⚠️ [`[select]`](https://lnx.dmoya.dev/components/select) Remove the size prop in favour of the control variables [`98f2df4`](https://github.com/dmoyadev/lnx/commit/98f2df45efe18a0d00caa08997f8e4521eea5317) <small>Daniel Moya</small>
- ⚠️ [`[input]`](https://lnx.dmoya.dev/components/input) Remove the size prop in favour of the control variables [`7d7ce9c`](https://github.com/dmoyadev/lnx/commit/7d7ce9cf43660af0055f0ce078e108fdd428a34d) <small>Daniel Moya</small>
- ⚠️ [`[themes]`](https://lnx.dmoya.dev/components/themes) Replace the size scale with control variables that can be overridden anywhere [`976660b`](https://github.com/dmoyadev/lnx/commit/976660ba68d089b341ce1408873db66962c7f57e) <small>Daniel Moya</small>
- 📝 [`[docs]`](https://lnx.dmoya.dev/components/docs) Fix broken sidebar links and showcase bugs, fill theme pages and follow the selected theme [`f4849b1`](https://github.com/dmoyadev/lnx/commit/f4849b10a8272e185331fd4a0d481cad06e395a7) <small>Daniel Moya</small>
- 🎨 [`[sandbox]`](https://lnx.dmoya.dev/components/sandbox) Show every component variant in a labelled grid with quick navigation [`b05052b`](https://github.com/dmoyadev/lnx/commit/b05052b5452fc92f53ebd81cae38ea56b164e9cb) <small>Daniel Moya</small>
- ⬆️ [`[deps]`](https://lnx.dmoya.dev/components/deps) Upgrade @types/node to 26 and refresh transitive dependencies [`ce8be7b`](https://github.com/dmoyadev/lnx/commit/ce8be7bba9ef9c21ff69538896ec4aa90f327f29) <small>Daniel Moya</small>
- 👷 [`[ci]`](https://lnx.dmoya.dev/components/ci) Run on Node 26 to match the supported engines [`672a729`](https://github.com/dmoyadev/lnx/commit/672a7290441943c797aef620f212dda7acbc06fc) <small>Daniel Moya</small>
- ✨ [`[input-otp]`](https://lnx.dmoya.dev/components/input-otp) Scale digits with the control height and allow overriding their size [`edc248d`](https://github.com/dmoyadev/lnx/commit/edc248df88d5171e6d43059a4ca6e26f7eddd462) <small>Daniel Moya</small>
- 🎨 [`[file-uploader]`](https://lnx.dmoya.dev/components/file-uploader) Size the remove button with the control variables [`2ffee35`](https://github.com/dmoyadev/lnx/commit/2ffee355f5431fc0e450f7982bf7aa8bf9928cec) <small>Daniel Moya</small>
- 🎨 [`[date-picker-window]`](https://lnx.dmoya.dev/components/date-picker-window) Size header buttons with the control variables [`da51f7d`](https://github.com/dmoyadev/lnx/commit/da51f7dabc6d334d709136996f6717b091f3980e) <small>Daniel Moya</small>
- 🐛 [`[button]`](https://lnx.dmoya.dev/components/button) Stop flex layouts from squeezing the button and cutting its text [`6f8fc7e`](https://github.com/dmoyadev/lnx/commit/6f8fc7e84fd427f6370aba0ea346074115f22bfa) <small>Daniel Moya</small>
- 🎨 [`[dropdown]`](https://lnx.dmoya.dev/components/dropdown) Fill the container width like the input does [`2bd6dd1`](https://github.com/dmoyadev/lnx/commit/2bd6dd189faecc28fcae45bd95b6cef0b44b41a8) <small>Daniel Moya</small>
- ✨ [`[date-picker]`](https://lnx.dmoya.dev/components/date-picker) Add small, medium and large sizes matching the buttons [`bb2f260`](https://github.com/dmoyadev/lnx/commit/bb2f260a020cf1e17aa9d47eb2266b67a5c0cf9a) <small>Daniel Moya</small>
- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Add small, medium and large sizes matching the buttons [`953ffac`](https://github.com/dmoyadev/lnx/commit/953ffac28ae9741300eb8c7b24690869c4084b0b) <small>Daniel Moya</small>
- ✨ [`[input]`](https://lnx.dmoya.dev/components/input) Add small, medium and large sizes matching the buttons [`e39dcfc`](https://github.com/dmoyadev/lnx/commit/e39dcfcde01506558b17d3a815aae829392fdc11) <small>Daniel Moya</small>
- 🎨 [`[modal]`](https://lnx.dmoya.dev/components/modal) Use the surface tokens and fix the close button offset [`5350fc6`](https://github.com/dmoyadev/lnx/commit/5350fc6e7170a06f600979aa9ad1f2d709c5c5b8) <small>Daniel Moya</small>
- 🎨 [`[date-picker-window]`](https://lnx.dmoya.dev/components/date-picker-window) Follow light and dark mode and fix undefined tokens [`cf6e584`](https://github.com/dmoyadev/lnx/commit/cf6e5842968be1cf317f78d7c3a7d05650c2defc) <small>Daniel Moya</small>
- 🎨 [`[dropdown]`](https://lnx.dmoya.dev/components/dropdown) Follow light and dark mode with the surface tokens [`4012f24`](https://github.com/dmoyadev/lnx/commit/4012f24ecd461fbe04f838b4ae6b05ba161728d9) <small>Daniel Moya</small>
- 🎨 [`[file-uploader]`](https://lnx.dmoya.dev/components/file-uploader) Use the shared field styles and drop unused rules [`f3013e0`](https://github.com/dmoyadev/lnx/commit/f3013e09dbe3f03d3297953ccf0f87444b345a41) <small>Daniel Moya</small>
- 🎨 [`[input-otp]`](https://lnx.dmoya.dev/components/input-otp) Use the shared control box, focus and error styles [`7498d23`](https://github.com/dmoyadev/lnx/commit/7498d2371cd970857a73e876004eb8eedd5e60e0) <small>Daniel Moya</small>
- 🎨 [`[select]`](https://lnx.dmoya.dev/components/select) Align selected content and options with the shared control size [`bd07d2b`](https://github.com/dmoyadev/lnx/commit/bd07d2b130214baac00dd5d9a4cb02603e83ff1b) <small>Daniel Moya</small>
- 🎨 [`[input]`](https://lnx.dmoya.dev/components/input) Match button height and use the shared field styles [`c26988f`](https://github.com/dmoyadev/lnx/commit/c26988f22934fc01256c1610eaeba49b0e7a3475) <small>Daniel Moya</small>
- 🎨 [`[button]`](https://lnx.dmoya.dev/components/button) Use the shared control sizes, radius and border [`dcb2cd0`](https://github.com/dmoyadev/lnx/commit/dcb2cd01a5c11e2d0bd1d77584b3e70cc29120a8) <small>Daniel Moya</small>
- 🎨 [`[themes]`](https://lnx.dmoya.dev/components/themes) Add shared control, surface and field styles for one visual system [`5797934`](https://github.com/dmoyadev/lnx/commit/57979346e92213b1256fd04e57fa246e7a182297) <small>Daniel Moya</small>

## [v0.8.0](https://github.com/dmoyadev/lnx/compare/v0.7.11...v0.8.0)

<small>📅 Released on: 1 November 2026</small>

- ⬆️ [`[icon]`](https://lnx.dmoya.dev/components/icon) Upgrade iconify-icon to 3 [`c2ea1f5`](https://github.com/dmoyadev/lnx/commit/c2ea1f518c16f04963fa0a493f2f90851462ebd3) <small>Daniel Moya</small>
- ⬆️ [`[deps]`](https://lnx.dmoya.dev/components/deps) Upgrade TypeScript to 6 and drop options removed in TypeScript 7 [`dc05cc5`](https://github.com/dmoyadev/lnx/commit/dc05cc59e280c1495107412e437837c7aa9e506d) <small>Daniel Moya</small>
- ⬆️ [`[deps]`](https://lnx.dmoya.dev/components/deps) Upgrade Vite to 8 and keep VitePress on a maintained Vite [`1479ada`](https://github.com/dmoyadev/lnx/commit/1479ada1abfd8a7bec70394c1e7d95befb429569) <small>Daniel Moya</small>
- ⬆️ [`[deps]`](https://lnx.dmoya.dev/components/deps) Upgrade ESLint to 10 [`c9abc0d`](https://github.com/dmoyadev/lnx/commit/c9abc0dd4c3fd4fa77c2fa2413f784660f13b6d4) <small>Daniel Moya</small>
- 👷 [`[ci]`](https://lnx.dmoya.dev/components/ci) Check types, lint and builds on every pull request [`836d692`](https://github.com/dmoyadev/lnx/commit/836d692f35b7971a013923f0cab407f03ff6cd5a) <small>Daniel Moya</small>
- ♻️ [`[date-picker]`](https://lnx.dmoya.dev/components/date-picker) Use the library dropdown instead of floating-vue and read dates in UTC [`499254a`](https://github.com/dmoyadev/lnx/commit/499254a69317e8f1bbff9e71996dadaf76c2d972) <small>Daniel Moya</small>
- 🐛 [`[date-picker-window]`](https://lnx.dmoya.dev/components/date-picker-window) Show the selected day the same in every timezone [`d2471c7`](https://github.com/dmoyadev/lnx/commit/d2471c70d5466db3081baeacdc1ee137a343478a) <small>Daniel Moya</small>
- 🐛 [`[file-uploader]`](https://lnx.dmoya.dev/components/file-uploader) Apply custom validity from the first render [`d6be962`](https://github.com/dmoyadev/lnx/commit/d6be9626b54ca5587a49c617e1d808918c6d49db) <small>Daniel Moya</small>
- 🐛 [`[input]`](https://lnx.dmoya.dev/components/input) Apply custom validity from the first render [`bb96e31`](https://github.com/dmoyadev/lnx/commit/bb96e31b9749fa43056376016fb5f8bcc88b8387) <small>Daniel Moya</small>
- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Send attributes and own props only where they belong [`dd0c4c0`](https://github.com/dmoyadev/lnx/commit/dd0c4c0a47103804526eb6812493d8667d570d19) <small>Daniel Moya</small>
- ♿ [`[modal]`](https://lnx.dmoya.dev/components/modal) Open as a native modal with Esc, focus handling and a labelled title [`c71e670`](https://github.com/dmoyadev/lnx/commit/c71e670f8dac7786ae7eeb6464497a310580bb10) <small>Daniel Moya</small>
- ✨ [`[dropdown]`](https://lnx.dmoya.dev/components/dropdown) Show content above modals, add fitContent and keep it inside the viewport [`ff63039`](https://github.com/dmoyadev/lnx/commit/ff630396edad4b34387481aa99b7a66ece569b70) <small>Daniel Moya</small>
- 🔥 [`[components]`](https://lnx.dmoya.dev/components/components) Remove install plugins that registered components without a name [`e384b5b`](https://github.com/dmoyadev/lnx/commit/e384b5b40121bc61949d8ca1d9133ef1200ba9de) <small>Daniel Moya</small>
- 🐛 [`[dropdown]`](https://lnx.dmoya.dev/components/dropdown) Apply offset changes after mount [`e6a8f47`](https://github.com/dmoyadev/lnx/commit/e6a8f47ac4a73f125204bb91833abda01c0d8dd1) <small>Daniel Moya</small>
- 🐛 [`[date-picker-window]`](https://lnx.dmoya.dev/components/date-picker-window) Fix weekday header order, first day offset and range disabled months [`6f0b050`](https://github.com/dmoyadev/lnx/commit/6f0b050f5f87552b14aa8b9c16d5cad104a13264) <small>Daniel Moya</small>
- 🐛 [`[input-otp]`](https://lnx.dmoya.dev/components/input-otp) Fix errors when pasting a full code or using arrows at the edges [`b17e62a`](https://github.com/dmoyadev/lnx/commit/b17e62ac80aae6f9c118d0f72571088cf41326be) <small>Daniel Moya</small>
- 🐛 [`[file-uploader]`](https://lnx.dmoya.dev/components/file-uploader) Stop attributes and listeners being applied twice [`aadd943`](https://github.com/dmoyadev/lnx/commit/aadd943135c43fa9422b4566b9590b7d44da434c) <small>Daniel Moya</small>
- 🐛 [`[input]`](https://lnx.dmoya.dev/components/input) Stop attributes and listeners being applied twice [`2df3b11`](https://github.com/dmoyadev/lnx/commit/2df3b1114fd23f26e7c24c2ef17d242b7e3cde10) <small>Daniel Moya</small>
- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Restore keyboard navigation and fix click outside closing the list [`addd19e`](https://github.com/dmoyadev/lnx/commit/addd19e0a7e77f43486bbf37eaeda9bb671a8869) <small>Daniel Moya</small>
- ⬆️ [`[deps]`](https://lnx.dmoya.dev/components/deps) Update dependencies within current major versions [`de950c5`](https://github.com/dmoyadev/lnx/commit/de950c5ee78be166d96b181d29ae8ac2fd4d1009) <small>Daniel Moya</small>

## [v0.7.11](https://github.com/dmoyadev/lnx/compare/v0.7.10...v0.7.11)

<small>📅 Released on: 10 October 2025</small>

- ✨ [`[modal]`](https://lnx.dmoya.dev/components/modal) Expose isOpen to allow programmatically opening/closing a modal [`9bfcc4a`](https://github.com/dmoyadev/lnx/commit/9bfcc4a4340a278a1105672953b88f28ee5a72d9) <small>Daniel Moya</small>

## [v0.7.10](https://github.com/dmoyadev/lnx/compare/v0.7.9...v0.7.10)

<small>📅 Released on: 8 October 2025</small>

- ✨ [`[file-uploader]`](https://lnx.dmoya.dev/components/file-uploader) Improve how uploads are managed [`fc7149c`](https://github.com/dmoyadev/lnx/commit/fc7149cf643bcf974a353c84a31ec47150458e2e) <small>Daniel Moya</small>
- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Add searching in all values at all levels of an option [`6382e26`](https://github.com/dmoyadev/lnx/commit/6382e26aef4b613e30c0911b424e3c00d520fe74) <small>Daniel Moya</small>

## [v0.7.9](https://github.com/dmoyadev/lnx/compare/v0.7.8...v0.7.9)

<small>📅 Released on: 7 October 2025</small>

- ✨ [`[dropdown]`](https://lnx.dmoya.dev/components/dropdown) Add component [`eefa6bd`](https://github.com/dmoyadev/lnx/commit/eefa6bde3e74734328b484c8e81470bcc966746f) <small>Daniel Moya</small>

## [v0.7.8](https://github.com/dmoyadev/lnx/compare/v0.7.7...v0.7.8)

<small>📅 Released on: 7 October 2025</small>

- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Fix typing slots scopes [`403f29d`](https://github.com/dmoyadev/lnx/commit/403f29d3bf64794ca6f682e095e523dc1b3b9cac) <small>Daniel Moya</small>

## [v0.7.7](https://github.com/dmoyadev/lnx/compare/v0.7.6...v0.7.7)

<small>📅 Released on: 7 October 2025</small>

- ⚠️ [`[select]`](https://lnx.dmoya.dev/components/select) Change "items" for "options" [`bcbc16f`](https://github.com/dmoyadev/lnx/commit/bcbc16f74336d29a75552392be41fec82aeec36c) <small>Daniel Moya</small>
- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Fix typing the modelValue [`d8a5ff6`](https://github.com/dmoyadev/lnx/commit/d8a5ff66c1fb0057d4da7a5b786d0fd7e0d11f3d) <small>Daniel Moya</small>

## [v0.7.6](https://github.com/dmoyadev/lnx/compare/v0.7.5...v0.7.6)

<small>📅 Released on: 3 October 2025</small>

- 🐛 [`[select]`](https://lnx.dmoya.dev/components/select) Remove debugging info [`fc6f6b1`](https://github.com/dmoyadev/lnx/commit/fc6f6b1352df35996408de6df59fc2fce5b6ec20) <small>Daniel Moya</small>

## [v0.7.5](https://github.com/dmoyadev/lnx/compare/v0.7.4...v0.7.5)

<small>📅 Released on: 3 October 2025</small>

- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Allow free text to be entered on demand [`3fce7ab`](https://github.com/dmoyadev/lnx/commit/3fce7ab18422f4c7da8455db9a58517ce088ac0c) <small>Daniel Moya</small>
- 🎨 [`[select]`](https://lnx.dmoya.dev/components/select) Resize list dropdown on input resize [`067506b`](https://github.com/dmoyadev/lnx/commit/067506b37b85364c14356d48c8e1fb63fb8cab8c) <small>Daniel Moya</small>

## [v0.7.4](https://github.com/dmoyadev/lnx/compare/v0.7.3...v0.7.4)

<small>📅 Released on: 2 October 2025</small>

- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Add async capabilities [`fd1fc1c`](https://github.com/dmoyadev/lnx/commit/fd1fc1c0662356fbf6d58e2f0f24db869ace5977) <small>Daniel Moya</small>
- 🏗️ [`[select]`](https://lnx.dmoya.dev/components/select) Refactor some features into composables [`526d137`](https://github.com/dmoyadev/lnx/commit/526d1377a85267a9a0c986b4b019617e7b6d6cf6) <small>Daniel Moya</small>

## [v0.7.3](https://github.com/dmoyadev/lnx/compare/v0.7.2...v0.7.3)

<small>📅 Released on: 1 October 2025</small>

- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Add slot for input value [`51bef42`](https://github.com/dmoyadev/lnx/commit/51bef4273a4ce93c6a1abf9c445801289e93037d) <small>Daniel Moya</small>

## [v0.7.2](https://github.com/dmoyadev/lnx/compare/v0.7.1...v0.7.2)

<small>📅 Released on: 1 October 2025</small>

- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Fix dropdown not being actually absolute positioned [`a2a66d6`](https://github.com/dmoyadev/lnx/commit/a2a66d60c50aaded1ff0d7ae4ddfe103462ecbfc) <small>Daniel Moya</small>
- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Fix typings of modifiers [`9f75d8a`](https://github.com/dmoyadev/lnx/commit/9f75d8ac8789d17f6f317d2868254378a65dbe5b) <small>Daniel Moya</small>

## [v0.7.1](https://github.com/dmoyadev/lnx/compare/v0.7.0...v0.7.1)

<small>📅 Released on: 1 October 2025</small>

- ✨ [`[select]`](https://lnx.dmoya.dev/components/select) Allow conversion of selected value in two way binding [`4da4122`](https://github.com/dmoyadev/lnx/commit/4da4122ac1c86abc2ab1af69213369cf40ae1b6c) <small>Daniel Moya</small>

## [v0.7.0](https://github.com/dmoyadev/lnx/compare/v0.6.0...v0.7.0)

<small>📅 Released on: 29 September 2025</small>

- ✨ [`[file-uploader]`](https://lnx.dmoya.dev/components/file-uploader) Add component [`53f9104`](https://github.com/dmoyadev/lnx/commit/53f9104dd03ef295699743e2e553fd74b4a8cc12) <small>Daniel Moya</small>

## [v0.6.0](https://github.com/dmoyadev/lnx/compare/v0.5.0...v0.6.0)

<small>📅 Released on: 26 September 2025</small>

- ✨ [`[LnxSelect]`](https://lnx.dmoya.dev/components/LnxSelect) Add component [`a208278`](https://github.com/dmoyadev/lnx/commit/a2082780303ce63a31cde2b17b302b9c57024c2c) <small>Daniel Moya</small>

## [v0.5.0](https://github.com/dmoyadev/lnx/compare/v0.3.3...v0.5.0)

<small>📅 Released on: 22 September 2025</small>

- ✨ [`[LnxDatePicker]`](https://lnx.dmoya.dev/components/LnxDatePicker) Add component [`13a4d7c`](https://github.com/dmoyadev/lnx/commit/13a4d7c2d4f87688cbd74ca676c735185e4c121d) <small>Daniel Moya</small>
- ✨ [`[LnxDatePickerWindow]`](https://lnx.dmoya.dev/components/LnxDatePickerWindow) Add component [`b3bbb0f`](https://github.com/dmoyadev/lnx/commit/b3bbb0fbfe24c6b760278466830a293aff1668a3) <small>Daniel Moya</small>
- 🏗️ [`[LnxButton]`](https://lnx.dmoya.dev/components/LnxButton) Change types to match standard [`bd308d0`](https://github.com/dmoyadev/lnx/commit/bd308d06b7fe8b460f860c2b6e5f2e380006eb2e) <small>Daniel Moya</small>

## [v0.3.3](https://github.com/dmoyadev/lnx/compare/v0.3.2...v0.3.3)

<small>📅 Released on: 10 September 2025</small>

- 🎨 [`[LnxInputOTP]`](https://lnx.dmoya.dev/components/LnxInputOTP) Fix center of helper and error text [`e55b167`](https://github.com/dmoyadev/lnx/commit/e55b167c86edb3eaff4000f6e4918307da5793ac) <small>Daniel Moya</small>
- ✨ Add LnxModal component [`4cebb89`](https://github.com/dmoyadev/lnx/commit/4cebb89bd8f418d1bdc2da2454ab95b73f15fb4a) <small>Daniel Moya</small>
- 📖 Fix demo container code when default slot has scope and there exist also named slots [`603815a`](https://github.com/dmoyadev/lnx/commit/603815a24ec4f2ea17a5c43c3386e38fc6e47fe2) <small>Daniel Moya</small>
- 🎨 Allow dynamic text and backgrounds color changes on dark mode [`c049401`](https://github.com/dmoyadev/lnx/commit/c049401bbf480ec282a5ad4fd1725017fbbda07c) <small>Daniel Moya</small>
- 🏗️️ Bump dependencies [`c2831e2`](https://github.com/dmoyadev/lnx/commit/c2831e29f51b04af134b19d5e89d7a9a126cbfde) <small>Daniel Moya</small>
- ✨ Add LnxInputOTP component [`7bc14f0`](https://github.com/dmoyadev/lnx/commit/7bc14f09479b8305ca842656ba020df2570788ba) <small>Daniel Moya</small>
- 🐛 Fix template files for componente creation script [`e0d8a59`](https://github.com/dmoyadev/lnx/commit/e0d8a594f7668b239696f64189bbc852be46c455) <small>Daniel Moya</small>
- ✨ Add a script to generate new components [`c5ceea8`](https://github.com/dmoyadev/lnx/commit/c5ceea8e8109911ce802e05de114f72629d0b03c) <small>Daniel Moya</small>
- 🛠️ Bump dependencies [`aa86f0c`](https://github.com/dmoyadev/lnx/commit/aa86f0cb286d6446cc5323e70a58c749cf831841) <small>Daniel Moya</small>
- ✨ Add CSS variables to allow modification of components [`04249eb`](https://github.com/dmoyadev/lnx/commit/04249eb982f628dc83c3134ae4d34f013bad2411) <small>Daniel Moya</small>
- 🛠️ Exclude docs files from build [`4dc8430`](https://github.com/dmoyadev/lnx/commit/4dc843022dc58aa3d0a80bb8405e154082cd7dc6) <small>Daniel Moya</small>
- 🛠️ Refactor how LnxButton docs showcase is generated [`17f674e`](https://github.com/dmoyadev/lnx/commit/17f674edae534f23a75bcb5c9bf701af0149ba3c) <small>Daniel Moya</small>
- 🛠️ Refactor how LnxIcon docs showcase is generated [`458b6ad`](https://github.com/dmoyadev/lnx/commit/458b6adaf30d5a8ca698541388254872bfedac3e) <small>Daniel Moya</small>
- ✨ Add LnxInput component [`53945b9`](https://github.com/dmoyadev/lnx/commit/53945b97afb15f46da9b7b490e36599b34c2896a) <small>Daniel Moya</small>
- ✨ Add LnxIcon component [`4387afe`](https://github.com/dmoyadev/lnx/commit/4387afebca21e6698e83a5c0c76f860948356dc0) <small>Daniel Moya</small>
- ✨ Add LnxIcon component [`975bf21`](https://github.com/dmoyadev/lnx/commit/975bf215bec27c15263c36da3e63dac0e95f990c) <small>Daniel Moya</small>

## [v0.3.2](https://github.com/dmoyadev/lnx/compare/v0.3.1...v0.3.2)

<small>📅 Released on: 10 September 2025</small>

- 🎨 [`[LnxInputOTP]`](https://lnx.dmoya.dev/components/LnxInputOTP) Fix center of helper and error text [`f669ed8`](https://github.com/dmoyadev/lnx/commit/f669ed8dcc76635a4b6fffede2a31f1fc8b8acac) <small>Daniel Moya</small>
- ✨ [`[LnxInputOTP]`](https://lnx.dmoya.dev/components/LnxInputOTP) Allow all type of characters [`6749d3a`](https://github.com/dmoyadev/lnx/commit/6749d3a2c057a0ae6eba9f08d3bd8df5ca953a0f) <small>Daniel Moya</small>
- ✨ [`[LnxModal]`](https://lnx.dmoya.dev/components/LnxModal) Add component [`c28eab7`](https://github.com/dmoyadev/lnx/commit/c28eab7c287e71d7752b690baad524f37997111e) <small>Daniel Moya</small>
- 📖 Fix demo container code when default slot has scope and there exist also named slots [`a9d3b57`](https://github.com/dmoyadev/lnx/commit/a9d3b571a20d53055fe90364c32de75c0fb3df64) <small>Daniel Moya</small>
- 🎨 Allow dynamic text and backgrounds color changes on dark mode [`ad22e05`](https://github.com/dmoyadev/lnx/commit/ad22e05c4bfdab8a0344460f7157c7e80617ec60) <small>Daniel Moya</small>
- 🏗️️ Bump dependencies [`02cc014`](https://github.com/dmoyadev/lnx/commit/02cc014d58a3c4cd1b8842b85004e4e0cadc3906) <small>Daniel Moya</small>
- ✨ [`[LnxInputOTP]`](https://lnx.dmoya.dev/components/LnxInputOTP) Add component [`8ddbf08`](https://github.com/dmoyadev/lnx/commit/8ddbf08c92e8b7044fccaa08179023a8f4ca9e6c) <small>Daniel Moya</small>
- 🐛 Fix template files for componente creation script [`9c8395d`](https://github.com/dmoyadev/lnx/commit/9c8395dfe9f69b2f4f8221612d49cb6a0194c678) <small>Daniel Moya</small>
- ✨ Add a script to generate new components [`d492450`](https://github.com/dmoyadev/lnx/commit/d492450fb5090c334ceba7c3655db851a745c39e) <small>Daniel Moya</small>
- 🛠️ Bump dependencies [`917daa7`](https://github.com/dmoyadev/lnx/commit/917daa7a39404e80cd6157a95cac101a877849bc) <small>Daniel Moya</small>
- ✨ Add CSS variables to allow modification of components [`96fda48`](https://github.com/dmoyadev/lnx/commit/96fda48c8ce840cd2b7f898b082d822ff97d39c1) <small>Daniel Moya</small>
- 🛠️ Exclude docs files from build [`3746ffb`](https://github.com/dmoyadev/lnx/commit/3746ffbd83c2e714093a197de3a4ff948ae85a2e) <small>Daniel Moya</small>
- 🛠️ [`[LnxButton]`](https://lnx.dmoya.dev/components/LnxButton) Refactor how docs showcase is generated [`388415e`](https://github.com/dmoyadev/lnx/commit/388415e7a0b2e2068fe2b0cefd9dd1edf0f3259f) <small>Daniel Moya</small>
- 🛠️ [`[LnxIcon]`](https://lnx.dmoya.dev/components/LnxIcon) Refactor how docs showcase is generated [`989288b`](https://github.com/dmoyadev/lnx/commit/989288b5b10c9e38c7a8b35c6d5c85f3926d5dce) <small>Daniel Moya</small>
- ✨ [`[LnxInput]`](https://lnx.dmoya.dev/components/LnxInput) Add component [`cac6f7c`](https://github.com/dmoyadev/lnx/commit/cac6f7cbe06f840338d3f5bca364f8c9d5895e42) <small>Daniel Moya</small>
- ✨ [`[LnxIcon]`](https://lnx.dmoya.dev/components/LnxIcon) Add component [`ccaf40c`](https://github.com/dmoyadev/lnx/commit/ccaf40c4569c37c8d4678f49df576d2ab7bf4124) <small>Daniel Moya</small>
- ✨ [`[LnxIcon]`](https://lnx.dmoya.dev/components/LnxIcon) Add component [`08faf7b`](https://github.com/dmoyadev/lnx/commit/08faf7b35c7ae232cd29eb1af71f23c6849a083a) <small>Daniel Moya</small>

## [v0.3.1](https://github.com/dmoyadev/lnx/compare/v0.3.0...v0.3.1)

<small>📅 Released on: 10 September 2025</small>

- ✨ Allow all type of characters in LnxInputOTP [`bcf265b`](https://github.com/dmoyadev/lnx/commit/bcf265b3f7d15572543bc37e31d0a8e1a5e4ace5) <small>Daniel Moya</small>

## [v0.3.0](https://github.com/dmoyadev/lnx/compare/v0.2.1...v0.3.0)

<small>📅 Released on: 4 September 2025</small>

- ✨ Add LnxModal component [`4cebb89`](https://github.com/dmoyadev/lnx/commit/4cebb89bd8f418d1bdc2da2454ab95b73f15fb4a) <small>Daniel Moya</small>
- 📖 Fix demo container code when default slot has scope and there exist also named slots [`603815a`](https://github.com/dmoyadev/lnx/commit/603815a24ec4f2ea17a5c43c3386e38fc6e47fe2) <small>Daniel Moya</small>
- 🎨 Allow dynamic text and backgrounds color changes on dark mode [`c049401`](https://github.com/dmoyadev/lnx/commit/c049401bbf480ec282a5ad4fd1725017fbbda07c) <small>Daniel Moya</small>

## [v0.2.1](https://github.com/dmoyadev/lnx/compare/v0.2.0...v0.2.1)

<small>📅 Released on: 3 September 2025</small>

## [v0.2.0](https://github.com/dmoyadev/lnx/compare/v0.1.12...v0.2.0)

<small>📅 Released on: 3 September 2025</small>

- 🏗️️ Bump dependencies [`c2831e2`](https://github.com/dmoyadev/lnx/commit/c2831e29f51b04af134b19d5e89d7a9a126cbfde) <small>Daniel Moya</small>
- ✨ Add LnxInputOTP component [`7bc14f0`](https://github.com/dmoyadev/lnx/commit/7bc14f09479b8305ca842656ba020df2570788ba) <small>Daniel Moya</small>
- 🐛 Fix template files for componente creation script [`e0d8a59`](https://github.com/dmoyadev/lnx/commit/e0d8a594f7668b239696f64189bbc852be46c455) <small>Daniel Moya</small>
- ✨ Add a script to generate new components [`c5ceea8`](https://github.com/dmoyadev/lnx/commit/c5ceea8e8109911ce802e05de114f72629d0b03c) <small>Daniel Moya</small>

## [v0.1.12](https://github.com/dmoyadev/lnx/compare/v0.1.11...v0.1.12)

<small>📅 Released on: 27 June 2025</small>

- 🛠️ Bump dependencies [`aa86f0c`](https://github.com/dmoyadev/lnx/commit/aa86f0cb286d6446cc5323e70a58c749cf831841) <small>Daniel Moya</small>

## [v0.1.11](https://github.com/dmoyadev/lnx/compare/v0.1.10...v0.1.11)

<small>📅 Released on: 6 March 2025</small>

- ✨ Add CSS variables to allow modification of components [`04249eb`](https://github.com/dmoyadev/lnx/commit/04249eb982f628dc83c3134ae4d34f013bad2411) <small>Daniel Moya</small>

## [v0.1.10](https://github.com/dmoyadev/lnx/compare/v0.1.9...v0.1.10)

<small>📅 Released on: 5 March 2025</small>

- 🛠️ Exclude docs files from build [`4dc8430`](https://github.com/dmoyadev/lnx/commit/4dc843022dc58aa3d0a80bb8405e154082cd7dc6) <small>Daniel Moya</small>

## [v0.1.9](https://github.com/dmoyadev/lnx/compare/v0.1.8...v0.1.9)

<small>📅 Released on: 5 March 2025</small>

- 🛠️ Refactor how LnxButton docs showcase is generated [`17f674e`](https://github.com/dmoyadev/lnx/commit/17f674edae534f23a75bcb5c9bf701af0149ba3c) <small>Daniel Moya</small>
- 🛠️ Refactor how LnxIcon docs showcase is generated [`458b6ad`](https://github.com/dmoyadev/lnx/commit/458b6adaf30d5a8ca698541388254872bfedac3e) <small>Daniel Moya</small>
- ✨ Add LnxInput component [`53945b9`](https://github.com/dmoyadev/lnx/commit/53945b97afb15f46da9b7b490e36599b34c2896a) <small>Daniel Moya</small>

## [v0.1.8](https://github.com/dmoyadev/lnx/compare/v0.1.7...v0.1.8)

<small>📅 Released on: 5 March 2025</small>

- ✨ Add LnxIcon component [`4387afe`](https://github.com/dmoyadev/lnx/commit/4387afebca21e6698e83a5c0c76f860948356dc0) <small>Daniel Moya</small>

## [v0.1.7](https://github.com/dmoyadev/lnx/compare/v0.1.6...v0.1.7)

<small>📅 Released on: 5 March 2025</small>

- ✨ Add LnxIcon component [`975bf21`](https://github.com/dmoyadev/lnx/commit/975bf215bec27c15263c36da3e63dac0e95f990c) <small>Daniel Moya</small>
- 🐛 Fix some small problems with componente configurator in docs [`7b7a48b`](https://github.com/dmoyadev/lnx/commit/7b7a48bfba32e7591f9c25ec948e4d6238a304fd) <small>Daniel Moya</small>
- 🛠️ Improve how demo code is generated when only one or no props [`4fe320e`](https://github.com/dmoyadev/lnx/commit/4fe320e12ed76c726923db99c5475f08687f4f82) <small>Daniel Moya</small>
- ✨ Automate documentation sidebar generation [`599c4aa`](https://github.com/dmoyadev/lnx/commit/599c4aa38f4cb5d766f0350edaa8497934414349) <small>Daniel Moya</small>
- 🛠️ Refactor slots to be simpler [`dabb537`](https://github.com/dmoyadev/lnx/commit/dabb53742753d05bbec69782f0d2064acd0f8e43) <small>Daniel Moya</small>
- ✨ Add showcasing select and switch props [`6e66820`](https://github.com/dmoyadev/lnx/commit/6e66820b17e35fc5035a84406d07b4b746b740d6) <small>Daniel Moya</small>

## [v0.1.6](https://github.com/dmoyadev/lnx/compare/v0.1.5...v0.1.6)

<small>📅 Released on: 31 January 2025</small>

- ⚙️ Refactor props & variations to a composable [`a69b401`](https://github.com/dmoyadev/lnx/commit/a69b40173b9ac81386a0b1109e8d95cd8f12dcea) <small>Daniel Moya</small>
- ✨ Add showing all variants for props in component showcase [`6c71a23`](https://github.com/dmoyadev/lnx/commit/6c71a23d562247784586a65e1b4f29ca4b7881f4) <small>Daniel Moya</small>
- ✨ Add code generation to showcased component [`5e01b52`](https://github.com/dmoyadev/lnx/commit/5e01b52a60eec70df01c6d706ecea1ce01cfc3f7) <small>Daniel Moya</small>
- ✨ Add reset button for showcased component [`5ae2755`](https://github.com/dmoyadev/lnx/commit/5ae2755bb1b60961c2dff08b8730a4b81c3cb9ae) <small>Daniel Moya</small>
- ✨ Add component changer to docs [`c92cf47`](https://github.com/dmoyadev/lnx/commit/c92cf47ca04bdaf3cbb35c5f881b227b6547162f) <small>Daniel Moya</small>
- ✨ Add theme switcher for docs [`8180af7`](https://github.com/dmoyadev/lnx/commit/8180af761b888f05a7ac88b6bcafcc2ec5598923) <small>Daniel Moya</small>
- 🎨 Add button shape prop [`3744a10`](https://github.com/dmoyadev/lnx/commit/3744a1060e7b24982d15764d30ebc34b13f8f857) <small>Daniel Moya</small>
- 🎨 Add button component styles [`b391f98`](https://github.com/dmoyadev/lnx/commit/b391f983d0b7b6b3170546ecd038d581fc2f1dc4) <small>Daniel Moya</small>
- 📖 Adjust theming documentation [`65b4386`](https://github.com/dmoyadev/lnx/commit/65b4386908a8f299e9198395019e8bec1022722a) <small>Daniel Moya</small>

## [v0.1.5](https://github.com/dmoyadev/lnx/compare/v0.1.4...v0.1.5)

<small>📅 Released on: 25 January 2025</small>

- 🎨 Customize docs and make theme switching dynamic on runtime [`0a85973`](https://github.com/dmoyadev/lnx/commit/0a8597397cb5bb2241b9da9e2b23e31f9a79d3f0) <small>Daniel Moya</small>

## [v0.1.4](https://github.com/dmoyadev/lnx/compare/v0.1.3...v0.1.4)

<small>📅 Released on: 25 January 2025</small>

- 🎨 Add ripple styles to button [`e65e38a`](https://github.com/dmoyadev/lnx/commit/e65e38ab34cf90f708dd3947c7cab142b36fbe81) <small>Daniel Moya</small>
- 🐛 Fix VitePress path in deploy workflow configuration [`b9a0572`](https://github.com/dmoyadev/lnx/commit/b9a05722e3b24a363fe6ee1afbde3ce465d0252d) <small>Daniel Moya</small>

## [v0.1.3](https://github.com/dmoyadev/lnx/compare/v0.1.2...v0.1.3)

<small>📅 Released on: 25 January 2025</small>

- 🐛 Fix reset not being correctly added to the styles [`5882c5c`](https://github.com/dmoyadev/lnx/commit/5882c5c132b62225ffed457bf6eba1a9d3def7e7) <small>Daniel Moya</small>

## [v0.1.2](https://github.com/dmoyadev/lnx/compare/v0.1.1...v0.1.2)

<small>📅 Released on: 24 January 2025</small>

- ✨ Add first types to button component [`799dbd3`](https://github.com/dmoyadev/lnx/commit/799dbd34e65503c2ebfa4ad8e04619e8d3b51ae6) <small>Daniel Moya</small>

## [v0.1.1](https://github.com/dmoyadev/lnx/compare/v0.1.0...v0.1.1)

<small>📅 Released on: 23 January 2025</small>

- ✨ Add theming options [`a3afb4b`](https://github.com/dmoyadev/lnx/commit/a3afb4bdfb634311240864240ca5ca8661cfdca9) <small>Daniel Moya</small>
- ✨ Add GitHub Pages for docs [`fc823f0`](https://github.com/dmoyadev/lnx/commit/fc823f027c17552bf91f4cb3ef80cc92642242a8) <small>Daniel Moya</small>
- ✨ Add initial theme design tokens [`260b7f2`](https://github.com/dmoyadev/lnx/commit/260b7f24c95eb0a615bf238cfa67601a460e1399) <small>Daniel Moya</small>
- ✨ Add Vitepress [`8625564`](https://github.com/dmoyadev/lnx/commit/86255642c051d1c03493f1225faf333383e99f27) <small>Daniel Moya</small>

## [v0.1.0](https://github.com/dmoyadev/lnx/compare/v0.0.1...v0.1.0)

<small>📅 Released on: 22 November 2024</small>

- ✨ Add correct typings and release process [`e7feac5`](https://github.com/dmoyadev/lnx/commit/e7feac58e337a3df033de2cde51bfe80755b262b) <small>Daniel Moya</small>
- ✨ Add eslint [`da416cb`](https://github.com/dmoyadev/lnx/commit/da416cbeaea95f4f8124242eb412c35a23c1eaa1) <small>Daniel Moya</small>
- ✨ Add changelog capabilities [`3171deb`](https://github.com/dmoyadev/lnx/commit/3171deb77791ed03cbfa7c24790552db71c02ab0) <small>Daniel Moya</small>

## v0.0.1

<small>📅 Released on: 18 November 2024</small>

- 🚀 Booting things up! [`06aacde`](https://github.com/dmoyadev/lnx/commit/06aacde1c72efa8b1deb4fd0eb22b2b7d46ab238) <small>Daniel Moya</small>
