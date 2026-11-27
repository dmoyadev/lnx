<script setup lang="ts">
import { computed, reactive, ref } from 'vue';
import { useData, type DefaultTheme } from 'vitepress';
import { LnxAvatar } from '../../packages/components/src/avatar';
import { LnxBadge } from '../../packages/components/src/badge';
import { LnxButton } from '../../packages/components/src/button';
import { LnxCheckbox } from '../../packages/components/src/checkbox';
import { LnxChip } from '../../packages/components/src/chip';
import { useConfirm } from '../../packages/components/src/confirm';
import { LnxDatePicker } from '../../packages/components/src/date-picker';
import { LnxDatePickerWindow } from '../../packages/components/src/date-picker-window';
import { LnxIcon } from '../../packages/components/src/icon';
import { LnxInput } from '../../packages/components/src/input';
import { LnxMenu, type MenuItem } from '../../packages/components/src/menu';
import { LnxProgress } from '../../packages/components/src/progress';
import { LnxRadioGroup } from '../../packages/components/src/radio-group';
import { LnxSelect } from '../../packages/components/src/select';
import { LnxSwitch } from '../../packages/components/src/switch';
import { LnxTabs } from '../../packages/components/src/tabs';
import { toast } from '../../packages/components/src/toaster';
import { LnxTooltip } from '../../packages/components/src/tooltip';
import HomeLynx from './HomeLynx.vue';
import { selectedTheme, Themes, type Theme } from './theme';

/* The list of components comes from the sidebar, so a new component shows up here on its own */
const { theme } = useData<DefaultTheme.Config>();
const componentGroups = computed(() => {
	const group = (theme.value.sidebar as DefaultTheme.SidebarItem[]).find(item => item.text === 'Components');
	return (group?.items ?? []).map(category => ({
		name: category.text,
		components: (category.items ?? []).map(item => ({
			name: item.text,
			link: `${group?.base}${item.link}`,
		})),
	}));
});
const componentCount = computed(() => componentGroups.value.reduce((count, group) => count + group.components.length, 0));

const docs = (slug: string) => `/components/${slug}/`;

/* Hero: the species of the sighting is the theme switcher of the whole site */
const species = computed({
	get: () => selectedTheme.value.name,
	set: name => selectedTheme.value = Object.values(Themes).find(t => t.name === name) ?? Themes.IBERIAN,
});
const SPECIES = [
	{
		value: Themes.BOBCAT.name,
		label: 'Bobcat',
		icon: Themes.BOBCAT.icon,
	},
	{
		value: Themes.IBERIAN.name,
		label: 'Iberian',
		icon: Themes.IBERIAN.icon,
	},
];
const SIGNS = [
	{
		value: 'tracks',
		label: 'Tracks',
	},
	{
		value: 'tufts',
		label: 'Ear tufts',
	},
	{
		value: 'kittens',
		label: 'Kittens',
	},
];
const sighting = reactive({
	place: '',
	date: undefined as Date | undefined,
	signs: ['tracks'],
	notify: true,
});

function report() {
	toast(`Sighting${sighting.place ? ` in ${sighting.place}` : ''} reported. Thank you!`, {
		variant: 'success',
		undo: () => {
			toast('Report withdrawn', {
				variant: 'info',
				duration: 2500,
			});
		},
	});
}

const INSTALL = 'pnpm add lnxjs-components';
async function copyInstall() {
	try {
		await navigator.clipboard.writeText(INSTALL);
		toast('Copied. Paste it in your terminal', {
			variant: 'info',
			duration: 2500,
		});
	} catch {
		toast('Couldn\'t copy it: select the command and copy it by hand', { variant: 'danger' });
	}
}

/* Themes */
const COATS: { theme: Theme, name: string, latin: string, text: string }[] = [
	{
		theme: Themes.BOBCAT,
		name: 'Bobcat',
		latin: 'Lynx rufus',
		text: 'A cold, light blue, like a snowy morning up north.',
	},
	{
		theme: Themes.IBERIAN,
		name: 'Iberian',
		latin: 'Lynx pardinus',
		text: 'A warm orange, like the Mediterranean scrubland at sunset. The coat these docs wear by default.',
	},
];

/* Live components */
const day = ref<Date>();

const MENU: MenuItem[] = [
	{
		type: 'header',
		label: 'kitten.jpg',
	},
	{
		label: 'Rename',
		icon: 'lucide:pencil',
		shortcut: 'f2',
	},
	{
		label: 'Duplicate',
		icon: 'lucide:copy',
		shortcut: 'mod+d',
	},
	{
		label: 'Share',
		icon: 'lucide:share',
		disabled: true,
	},
	{ type: 'divider' },
	{
		label: 'Delete',
		icon: 'lucide:trash-2',
		danger: true,
	},
];

let photos = 12;
function savePhoto() {
	photos++;
	toast(`Photo saved. You have ${photos}`, {
		undo: () => {
			photos--;
		},
	});
}

const confirm = useConfirm();
const answer = ref('');
async function deletePhoto() {
	answer.value = await confirm({
		title: 'Delete «kitten.jpg»?',
		message: 'It can\'t be undone.',
		confirmText: 'Delete',
		variant: 'danger',
	}) ? 'Deleted' : 'Kept, phew';
}

const TABS = [
	{
		value: 'sightings',
		label: 'Sightings',
		badge: 12,
	},
	{
		value: 'tracks',
		label: 'Tracks',
		badge: 3,
	},
	{
		value: 'map',
		label: 'Map',
		icon: 'lucide:map',
	},
];
const tab = ref('sightings');

const settings = reactive({
	nightVision: true,
	rangers: false,
	adults: true,
	kittens: false,
});
const favourite = ref('Iberian lynx');

const DETAILS = [
	{
		icon: 'lucide:keyboard',
		title: 'Keyboard first',
		text: 'Arrows move through menus and options, Esc closes, and useShortcut binds your own keys, all listed in one sheet.',
	},
	{
		icon: 'lucide:focus',
		title: 'Focus that comes back',
		text: 'Dialogs keep the focus inside while they are open, and give it back to the button that opened them.',
	},
	{
		icon: 'lucide:ear',
		title: 'Heard, not only seen',
		text: 'Toasts are read out as they come, tooltips describe their element and decorative icons stay silent.',
	},
	{
		icon: 'lucide:languages',
		title: 'In your users\' language',
		text: 'One locale gives the months, the week days and how dates are written, straight from the browser.',
	},
	{
		icon: 'lucide:moon-star',
		title: 'Dark when you say so',
		text: 'The dark class on the page, or on any element for a dark island in a light page.',
	},
	{
		icon: 'simple-icons:nuxtdotjs',
		title: 'Nuxt in one line',
		text: 'A module that imports every component on its own, adds the styles and links with NuxtLink.',
	},
];
</script>

<template>
	<div class="home">
		<!-- Hero -->
		<section class="hero">
			<div
				class="coat"
				aria-hidden="true"
			/>

			<div class="container hero-grid">
				<div class="hero-text">
					<LnxBadge
						variant="primary"
						mode="soft"
						dot
					>
						{{ componentCount }} components for Vue 3
					</LnxBadge>

					<h1>
						<em>Sharp-eyed</em> components for Vue
					</h1>

					<p class="lead">
						Lnx looks after the details you would otherwise check on every screen: the keyboard, the focus,
						screen readers, dates in your users' language and dark mode. Pick a lynx, make it yours and ship.
					</p>

					<div class="actions">
						<LnxButton
							href="/get-started"
							size="lg"
						>
							Get started
							<template #suffix>
								<LnxIcon icon="lucide:arrow-right" />
							</template>
						</LnxButton>
						<LnxButton
							href="#components"
							size="lg"
							mode="outline"
						>
							See them alive
						</LnxButton>
					</div>

					<div class="install">
						<code><span aria-hidden="true">$ </span>{{ INSTALL }}</code>
						<LnxTooltip text="Copy">
							<LnxButton
								shape="icon"
								mode="clear"
								variant="grayscale"
								size="sm"
								aria-label="Copy the install command"
								@click="copyInstall()"
							>
								<LnxIcon icon="lucide:copy" />
							</LnxButton>
						</LnxTooltip>
					</div>
				</div>

				<div class="hero-demo">
					<div class="sighting">
						<HomeLynx class="peeking" />
						<form
							class="sighting-card"
							aria-labelledby="sighting-title"
							@submit.prevent="report()"
						>
							<p
								id="sighting-title"
								class="sighting-title"
							>
								Report a sighting
							</p>
							<LnxRadioGroup
								v-model="species"
								:options="SPECIES"
								mode="segmented"
								is-block
							>
								Species
							</LnxRadioGroup>
							<LnxInput
								v-model="sighting.place"
								:placeholder="species === Themes.IBERIAN.name ? 'Sierra de Andújar' : 'Big Bend, Texas'"
							>
								Where
							</LnxInput>
							<LnxDatePicker
								v-model="sighting.date"
								placeholder="Pick the day"
							>
								When
							</LnxDatePicker>
							<LnxRadioGroup
								v-model="sighting.signs"
								:options="SIGNS"
								multiple
								size="sm"
							>
								What did you see?
							</LnxRadioGroup>
							<LnxSwitch v-model="sighting.notify">
								Tell me about new sightings nearby
							</LnxSwitch>
							<LnxButton
								type="submit"
								is-block
							>
								Report sighting
							</LnxButton>
						</form>
					</div>
					<p class="hint">
						<LnxIcon icon="lucide:sparkles" />
						Every field is a real Lnx component. Change the species: the whole site follows.
					</p>
				</div>
			</div>
		</section>

		<!-- Themes -->
		<section class="container section">
			<header class="section-header">
				<p class="eyebrow">
					Themes
				</p>
				<h2>Pick your lynx</h2>
				<p>
					A theme is four brand colors and its fonts, switched with one attribute. Spacing, radii, shadows and
					states are shared, so every theme feels finished from day one.
				</p>
			</header>

			<div class="coats">
				<button
					v-for="coat in COATS"
					:key="coat.name"
					type="button"
					class="coat-card"
					:aria-pressed="selectedTheme.name === coat.theme.name"
					:style="{ '--coat': coat.theme.color }"
					@click="selectedTheme = coat.theme"
				>
					<span class="swatch">
						<LnxIcon
							:icon="coat.theme.icon"
							:size="28"
						/>
					</span>
					<span class="coat-name">{{ coat.name }} <i>{{ coat.latin }}</i></span>
					<span class="coat-text">{{ coat.text }}</span>
					<span class="coat-state">
						<LnxIcon :icon="selectedTheme.name === coat.theme.name ? 'lucide:check' : 'lucide:paintbrush'" />
						{{ selectedTheme.name === coat.theme.name ? 'Wearing it' : 'Try it on' }}
					</span>
				</button>

				<a
					href="/themes/builder"
					class="coat-card is-yours"
				>
					<span class="swatch">
						<LnxIcon
							icon="lucide:palette"
							:size="28"
						/>
					</span>
					<span class="coat-name">Your own <i>Lynx tuus</i></span>
					<span class="coat-text">Your brand colors on every component, live, before you write a line of CSS.</span>
					<span class="coat-state">
						<LnxIcon icon="lucide:arrow-right" />
						Open the theme builder
					</span>
				</a>
			</div>

			<pre
				class="snippet"
				aria-label="The HTML that sets the theme"
			><code><span class="tag">&lt;html</span> <span class="attr">data-theme</span>=<span class="value">"{{ selectedTheme.name }}"</span><span class="tag">&gt;</span></code></pre>
		</section>

		<!-- Live components -->
		<section
			id="components"
			class="container section"
		>
			<header class="section-header">
				<p class="eyebrow">
					Components
				</p>
				<h2>Every one of them, alive</h2>
				<p>
					No screenshots here. Click, type and Tab through the real thing, then open its page for every
					prop, slot and example.
				</p>
			</header>

			<div class="bento">
				<article class="tile is-tall">
					<header>
						<a :href="docs('date-picker-window')">DatePickerWindow <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>Pick a day, or a whole range. Months and years are one click away.</p>
					</header>
					<div class="demo">
						<LnxDatePickerWindow v-model="day" />
					</div>
				</article>

				<article class="tile">
					<header>
						<a :href="docs('menu')">Menu <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>Open it and move with the arrows.</p>
					</header>
					<div class="demo">
						<LnxMenu
							:items="MENU"
							@select="toast(`${$event.label}, done`, { duration: 2000 })"
						>
							<template #trigger="{ attrs }">
								<LnxButton
									mode="outline"
									v-bind="attrs"
								>
									More actions
									<template #suffix>
										<LnxIcon icon="lucide:chevron-down" />
									</template>
								</LnxButton>
							</template>
						</LnxMenu>
					</div>
				</article>

				<article class="tile">
					<header>
						<a :href="docs('toaster')">Toaster <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>Messages you can undo, from anywhere.</p>
					</header>
					<div class="demo">
						<LnxButton @click="savePhoto()">
							Save photo
						</LnxButton>
						<LnxButton
							variant="danger"
							mode="soft"
							@click="toast('Couldn\'t upload: the network is down', { variant: 'danger' })"
						>
							Fail
						</LnxButton>
					</div>
				</article>

				<article class="tile is-wide">
					<header>
						<a :href="docs('tabs')">Tabs <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>With counts and icons, and links when they have a route.</p>
					</header>
					<div class="demo is-start">
						<LnxTabs
							v-model="tab"
							:tabs="TABS"
							aria-label="Lynx records"
						>
							<template #sightings>
								12 sightings this month, 3 of them with kittens.
							</template>
							<template #tracks>
								3 trails of tracks, the last one by the river.
							</template>
							<template #map>
								The map would go here. It's a lynx: you won't see it coming.
							</template>
						</LnxTabs>
					</div>
				</article>

				<article class="tile">
					<header>
						<a :href="docs('switch')">Switch, Checkbox &amp; Chip <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>Every control, the same height and voice.</p>
					</header>
					<div class="demo is-column">
						<LnxSwitch v-model="settings.nightVision">
							Night vision
						</LnxSwitch>
						<LnxCheckbox v-model="settings.rangers">
							Notify the rangers
						</LnxCheckbox>
						<div class="row">
							<LnxChip v-model:selected="settings.adults">
								Adults
							</LnxChip>
							<LnxChip v-model:selected="settings.kittens">
								Kittens
							</LnxChip>
						</div>
					</div>
				</article>

				<article class="tile">
					<header>
						<a :href="docs('tooltip')">Tooltip <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>Point at a button, or reach it with Tab.</p>
					</header>
					<div class="demo">
						<div
							class="toolbar"
							role="toolbar"
							aria-label="Text format"
						>
							<LnxTooltip
								text="Bold"
								shortcut="mod+b"
							>
								<LnxButton
									shape="icon"
									mode="clear"
									variant="grayscale"
									aria-label="Bold"
								>
									<LnxIcon icon="lucide:bold" />
								</LnxButton>
							</LnxTooltip>
							<LnxTooltip
								text="Italic"
								shortcut="mod+i"
							>
								<LnxButton
									shape="icon"
									mode="clear"
									variant="grayscale"
									aria-label="Italic"
								>
									<LnxIcon icon="lucide:italic" />
								</LnxButton>
							</LnxTooltip>
							<LnxTooltip
								text="Add a link"
								shortcut="mod+shift+k"
							>
								<LnxButton
									shape="icon"
									mode="clear"
									variant="grayscale"
									aria-label="Add a link"
								>
									<LnxIcon icon="lucide:link" />
								</LnxButton>
							</LnxTooltip>
						</div>
					</div>
				</article>

				<article class="tile">
					<header>
						<a :href="docs('confirm')">Confirm <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>A themed <code>window.confirm</code> you can await.</p>
					</header>
					<div class="demo is-centered">
						<LnxButton
							variant="danger"
							@click="deletePhoto()"
						>
							<template #prefix>
								<LnxIcon icon="lucide:trash-2" />
							</template>
							Delete photo
						</LnxButton>
						<span
							class="answer"
							aria-live="polite"
						>{{ answer }}</span>
					</div>
				</article>

				<article class="tile">
					<header>
						<a :href="docs('select')">Select <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>Type to filter. Options can also load as you search.</p>
					</header>
					<div class="demo is-column">
						<LnxSelect
							v-model="favourite"
							:options="['Bobcat', 'Canada lynx', 'Eurasian lynx', 'Iberian lynx']"
							searchable
						>
							Your favourite lynx
						</LnxSelect>
					</div>
				</article>

				<article class="tile is-wide">
					<header>
						<a :href="docs('avatar')">Avatar, Badge &amp; Progress <LnxIcon icon="lucide:arrow-up-right" /></a>
						<p>The small pieces that make a screen feel done.</p>
					</header>
					<div class="demo is-column">
						<div class="row">
							<LnxAvatar
								name="Ana López"
								status="online"
							/>
							<LnxAvatar
								name="Marc Puig"
								status="busy"
							/>
							<LnxAvatar
								name="Laia Vidal"
								status="away"
							/>
							<LnxBadge variant="primary">
								New
							</LnxBadge>
							<LnxBadge
								variant="success"
								mode="solid"
							>
								Spotted
							</LnxBadge>
							<LnxBadge
								variant="warning"
								dot
							>
								Shy
							</LnxBadge>
						</div>
						<LnxProgress
							:value="68"
							label="Trail camera upload"
							show-value
						/>
					</div>
				</article>
			</div>

			<div class="pack">
				<p class="pack-title">
					And the whole pack, {{ componentCount }} of them:
				</p>
				<div
					v-for="group in componentGroups"
					:key="group.name"
					class="pack-group"
				>
					<span class="pack-category">{{ group.name }}</span>
					<a
						v-for="component in group.components"
						:key="component.link"
						:href="component.link"
					>{{ component.name }}</a>
				</div>
			</div>
		</section>

		<!-- Details -->
		<section class="container section">
			<header class="section-header">
				<p class="eyebrow">
					Details
				</p>
				<h2>The little things, by instinct</h2>
				<p>What you would have to remember on every screen, already there on every component.</p>
			</header>

			<ul class="details">
				<li
					v-for="detail in DETAILS"
					:key="detail.title"
				>
					<span class="detail-icon">
						<LnxIcon
							:icon="detail.icon"
							:size="22"
						/>
					</span>
					<strong>{{ detail.title }}</strong>
					<p>{{ detail.text }}</p>
				</li>
			</ul>
		</section>

		<!-- Setup -->
		<section class="container section">
			<header class="section-header">
				<p class="eyebrow">
					Get started
				</p>
				<h2>Three steps to a purr</h2>
			</header>

			<ol class="steps">
				<li>
					<span class="step-title">Install it</span>
					<pre class="snippet"><code>{{ INSTALL }}</code></pre>
				</li>
				<li>
					<span class="step-title">Add the styles to your entry file</span>
					<pre class="snippet"><code><span class="tag">import</span> <span class="value">'lnxjs-components/dist/base.css'</span>;</code></pre>
				</li>
				<li>
					<span class="step-title">Pick your lynx</span>
					<pre class="snippet"><code><span class="tag">&lt;html</span> <span class="attr">data-theme</span>=<span class="value">"{{ selectedTheme.name }}"</span><span class="tag">&gt;</span></code></pre>
				</li>
			</ol>
			<p class="steps-more">
				On Nuxt? <a href="/get-started#nuxt">One module</a> does all three, and imports the components for you.
			</p>
		</section>

		<!-- Story -->
		<section class="container section story">
			<div class="story-numbers">
				<div>
					<span class="number">&lt;100</span>
					<span class="label">Iberian lynxes in the wild, 2002</span>
				</div>
				<LnxIcon
					icon="lucide:move-right"
					:size="40"
					class="story-arrow"
				/>
				<div>
					<span class="number">2,000+</span>
					<span class="label">Iberian lynxes in the wild today</span>
				</div>
			</div>
			<div class="story-text">
				<h2>Why a lynx?</h2>
				<p>
					Two decades ago the Iberian lynx was about to disappear. It came back thanks to years of patient,
					careful work, where every small detail counted.
				</p>
				<p>
					Lnx is named after the lynx, and its themes after lynx species. It tries to work the same way:
					small, sharp-eyed and patient with the little things, so your screens don't have to be.
				</p>
			</div>
		</section>

		<!-- Call to action -->
		<section class="container section cta">
			<h2>Ready to pounce?</h2>
			<div class="actions">
				<LnxButton
					href="/get-started"
					size="lg"
				>
					Get started
					<template #suffix>
						<LnxIcon icon="lucide:arrow-right" />
					</template>
				</LnxButton>
				<LnxButton
					href="https://github.com/dmoyadev/lnx"
					size="lg"
					mode="outline"
					variant="grayscale"
				>
					<template #prefix>
						<LnxIcon icon="simple-icons:github" />
					</template>
					Star it on GitHub
				</LnxButton>
			</div>
		</section>
	</div>
</template>

<style scoped lang="scss">
.home {
	overflow-x: clip;
}

.container {
	max-width: 1152px;
	margin-inline: auto;
	padding-inline: 24px;

	@media (min-width: 768px) {
		padding-inline: 48px;
	}
}

h1,
h2 {
	font-family: var(--lnx-font-family-heading);
	font-weight: 700;
	letter-spacing: -.01em;
	text-wrap: balance;
	color: var(--vp-c-text-1);
}

h1 {
	font-size: clamp(2.6rem, 6vw, 4.5rem);
	line-height: 1.05;

	em {
		font-style: italic;
		color: var(--lnx-color-primary);
		transition: color 400ms;
	}
}

h2 {
	font-size: clamp(2rem, 4vw, 3rem);
	line-height: 1.1;
}

.actions {
	display: flex;
	flex-wrap: wrap;
	gap: 12px;
}

/* Hero */
.hero {
	position: relative;
	isolation: isolate;
	padding-block: 48px 80px;

	&::before {
		content: '';
		position: absolute;
		inset: -64px 0 0;
		z-index: -2;
		background: radial-gradient(48rem 32rem at 75% 35%, color-mix(in srgb, var(--lnx-color-primary) 20%, transparent), transparent 70%);
		transition: background 400ms;
	}

	@media (min-width: 960px) {
		padding-block: 56px 96px;
	}
}

/* Lynx spots, fading out from behind the demo */
.coat {
	position: absolute;
	inset: -64px 0 0;
	z-index: -1;
	background-color: var(--lnx-color-primary);
	opacity: .14;
	mask-image:
		url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cg fill='%23000'%3E%3Cellipse cx='20' cy='24' rx='7' ry='5' transform='rotate(-20 20 24)'/%3E%3Cellipse cx='78' cy='14' rx='5' ry='4'/%3E%3Cellipse cx='112' cy='46' rx='8' ry='5' transform='rotate(30 112 46)'/%3E%3Cellipse cx='52' cy='62' rx='4' ry='3'/%3E%3Cellipse cx='16' cy='96' rx='5' ry='6'/%3E%3Cellipse cx='70' cy='108' rx='8' ry='5' transform='rotate(-35 70 108)'/%3E%3Cellipse cx='122' cy='118' rx='4' ry='4'/%3E%3Cellipse cx='98' cy='84' rx='3' ry='2.5'/%3E%3Cellipse cx='40' cy='130' rx='3' ry='2'/%3E%3C/g%3E%3C/svg%3E"),
		radial-gradient(40rem 28rem at 75% 40%, #000, transparent 75%);
	mask-composite: intersect;
	transition: background-color 400ms;
}

.hero-grid {
	display: grid;
	gap: 16px;
	align-items: center;

	@media (min-width: 960px) {
		grid-template-columns: 1.15fr .85fr;
		align-items: end;
		gap: 48px;
	}
}

.hero-text {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 24px;
}

.lead {
	max-width: 56ch;
	font-size: 1.15rem;
	line-height: 1.6;
	color: var(--vp-c-text-2);
}

.install {
	display: flex;
	align-items: center;
	gap: 4px;
	padding: 4px 4px 4px 16px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 10px;
	background: var(--vp-c-bg-soft);
	font-family: var(--vp-font-family-mono);
	font-size: .9rem;

	span {
		color: var(--lnx-color-primary);
	}
}

/* The top padding is the room of the lynx above the card */
.hero-demo {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 16px;
	padding-top: 96px;
}

.sighting {
	position: relative;
	width: 100%;
	max-width: 400px;
}

/* The paws hang 16px over the top edge of the card */
.peeking {
	position: absolute;
	right: 28px;
	bottom: calc(100% - 16px);
	z-index: 1;
	width: 180px;
}

.sighting-card {
	display: flex;
	flex-direction: column;
	gap: 16px;
	padding: 28px 24px 24px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 16px;
	background: var(--vp-c-bg-soft);
	box-shadow: var(--lnx-elevation-4);
}

.sighting-title {
	font-family: var(--lnx-font-family-heading);
	font-size: 1.4rem;
	font-weight: 700;
	color: var(--vp-c-text-1);
}

.hint {
	display: flex;
	align-items: center;
	gap: 8px;
	max-width: 400px;
	font-size: .85rem;
	color: var(--vp-c-text-2);

	:deep(iconify-icon) {
		flex-shrink: 0;
		color: var(--lnx-color-primary);
	}
}

/* Sections */
.section {
	padding-block: 64px;

	@media (min-width: 960px) {
		padding-block: 88px;
	}
}

.section-header {
	display: flex;
	flex-direction: column;
	gap: 12px;
	max-width: 640px;
	margin-bottom: 40px;

	> p:last-child {
		font-size: 1.05rem;
		line-height: 1.6;
		color: var(--vp-c-text-2);
	}
}

.eyebrow {
	font-size: .8rem;
	font-weight: 600;
	letter-spacing: .12em;
	text-transform: uppercase;
	color: var(--lnx-color-primary);
}

.snippet {
	overflow-x: auto;
	padding: 14px 18px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 10px;
	background: var(--vp-c-bg-alt);
	font-family: var(--vp-font-family-mono);
	font-size: .9rem;
	line-height: 1.5;
	color: var(--vp-c-text-1);

	.tag {
		color: var(--vp-c-text-2);
	}

	.attr {
		color: var(--lnx-color-primary-light);
	}

	.value {
		color: var(--lnx-color-primary);
	}
}

/* Themes */
.coats {
	display: grid;
	gap: 16px;
	margin-bottom: 24px;

	@media (min-width: 768px) {
		grid-template-columns: repeat(3, 1fr);
	}
}

.coat-card {
	--coat: var(--lnx-color-primary);

	display: flex;
	flex-direction: column;
	align-items: flex-start;
	gap: 12px;
	padding: 24px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 16px;
	background: var(--vp-c-bg-soft);
	text-align: start;
	cursor: pointer;
	transition: border-color 200ms, transform 200ms, box-shadow 200ms;

	&:hover {
		border-color: var(--coat);
		transform: translateY(-2px);
	}

	&:focus-visible {
		outline: 2px solid var(--coat);
		outline-offset: 2px;
	}

	&[aria-pressed='true'] {
		border-color: var(--coat);
		box-shadow: 0 0 0 1px var(--coat), 0 12px 40px -16px var(--coat);
	}

	&.is-yours .swatch {
		background: conic-gradient(from 200deg, #7fc1dc, #b49cf0, #ec9c5d, #6cc785, #7fc1dc);
	}

	@media (prefers-reduced-motion: reduce) {
		&:hover {
			transform: none;
		}
	}
}

.swatch {
	display: grid;
	place-items: center;
	width: 56px;
	height: 56px;
	border-radius: 50%;
	background: var(--coat);
	color: var(--lnx-color-gray-10);
}

.coat-name {
	font-family: var(--lnx-font-family-heading);
	font-size: 1.5rem;
	font-weight: 700;
	color: var(--vp-c-text-1);

	i {
		margin-left: 6px;
		font-family: var(--vp-font-family-base);
		font-size: .85rem;
		font-weight: 400;
		color: var(--vp-c-text-2);
	}
}

.coat-text {
	flex-grow: 1;
	line-height: 1.55;
	color: var(--vp-c-text-2);
}

.coat-state {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	font-size: .9rem;
	font-weight: 600;
	color: var(--coat);
}

/* Live components */
.bento {
	display: grid;
	grid-auto-flow: dense;
	gap: 16px;

	@media (min-width: 640px) {
		grid-template-columns: repeat(2, 1fr);
	}

	@media (min-width: 960px) {
		grid-template-columns: repeat(3, 1fr);
	}
}

.tile {
	display: flex;
	flex-direction: column;
	gap: 20px;
	min-width: 0;
	padding: 20px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 16px;
	background: var(--vp-c-bg-soft);
	transition: border-color 200ms;

	&:hover,
	&:focus-within {
		border-color: color-mix(in srgb, var(--lnx-color-primary) 50%, var(--vp-c-divider));
	}

	@media (min-width: 640px) {
		&.is-wide {
			grid-column: span 2;
		}
	}

	@media (min-width: 960px) {
		&.is-tall {
			grid-row: span 2;
		}
	}

	header {
		display: flex;
		flex-direction: column;
		gap: 4px;

		a {
			display: inline-flex;
			align-items: center;
			gap: 4px;
			width: fit-content;
			font-weight: 600;
			color: var(--vp-c-text-1);
			transition: color 200ms;

			&:hover {
				color: var(--lnx-color-primary);
			}
		}

		p {
			font-size: .9rem;
			line-height: 1.5;
			color: var(--vp-c-text-2);
		}

		code {
			font-family: var(--vp-font-family-mono);
			font-size: .85em;
		}
	}
}

.demo {
	display: flex;
	flex-grow: 1;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	gap: 12px;
	min-height: 96px;

	&.is-start {
		align-items: flex-start;
		justify-content: flex-start;

		> * {
			width: 100%;
		}
	}

	&.is-column {
		flex-direction: column;
		align-items: stretch;
	}

	&.is-centered {
		flex-direction: column;
	}
}

.row {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px;
}

.toolbar {
	display: flex;
	gap: 4px;
	padding: 4px;
	border: 1px solid var(--vp-c-divider);
	border-radius: 10px;
}

.answer {
	min-height: 1.5em;
	text-align: center;
	color: var(--vp-c-text-2);
}

.pack {
	display: flex;
	flex-direction: column;
	gap: 12px;
	margin-top: 40px;
}

.pack-title {
	font-weight: 600;
	color: var(--vp-c-text-1);
}

.pack-group {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 8px;

	a {
		padding: 4px 12px;
		border: 1px solid var(--vp-c-divider);
		border-radius: 999px;
		font-size: .9rem;
		color: var(--vp-c-text-2);
		transition: color 200ms, border-color 200ms;

		&:hover {
			border-color: var(--lnx-color-primary);
			color: var(--lnx-color-primary);
		}
	}
}

.pack-category {
	min-width: 72px;
	font-size: .8rem;
	font-weight: 600;
	letter-spacing: .08em;
	text-transform: uppercase;
	color: var(--vp-c-text-3);
}

/* Details */
.details {
	display: grid;
	gap: 32px 24px;

	@media (min-width: 640px) {
		grid-template-columns: repeat(2, 1fr);
	}

	@media (min-width: 960px) {
		grid-template-columns: repeat(3, 1fr);
	}

	li {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	strong {
		font-size: 1.05rem;
		color: var(--vp-c-text-1);
	}

	p {
		line-height: 1.6;
		color: var(--vp-c-text-2);
	}
}

.detail-icon {
	display: grid;
	place-items: center;
	width: 44px;
	height: 44px;
	margin-bottom: 4px;
	border-radius: 12px;
	background: color-mix(in srgb, var(--lnx-color-primary) 14%, transparent);
	color: var(--lnx-color-primary);
}

/* Setup */
.steps {
	display: grid;
	gap: 24px;
	max-width: 720px;
	counter-reset: step;

	li {
		display: flex;
		flex-direction: column;
		gap: 12px;
		min-width: 0;
		counter-increment: step;
	}
}

.step-title {
	display: flex;
	align-items: center;
	gap: 12px;
	font-weight: 600;
	color: var(--vp-c-text-1);

	&::before {
		content: counter(step);
		display: grid;
		place-items: center;
		flex-shrink: 0;
		width: 28px;
		height: 28px;
		border-radius: 50%;
		background: var(--lnx-color-primary);
		color: var(--lnx-color-primary-accent);
		font-size: .85rem;
	}
}

.steps-more {
	margin-top: 24px;
	color: var(--vp-c-text-2);

	a {
		font-weight: 600;
		color: var(--lnx-color-primary);
		text-decoration: underline;
		text-underline-offset: 3px;
	}
}

/* Story */
.story {
	display: grid;
	gap: 48px;
	align-items: center;

	@media (min-width: 960px) {
		grid-template-columns: 1fr 1fr;
		gap: 64px;
	}
}

.story-numbers {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 24px;

	> div {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
}

.number {
	font-family: var(--lnx-font-family-heading);
	font-size: clamp(2.75rem, 5vw, 4rem);
	font-weight: 700;
	line-height: 1;
	color: var(--vp-c-text-1);

	div:last-child > & {
		color: var(--lnx-color-primary);
	}
}

.label {
	max-width: 18ch;
	font-size: .9rem;
	color: var(--vp-c-text-2);
}

.story-arrow {
	color: var(--vp-c-text-3);
}

.story-text {
	display: flex;
	flex-direction: column;
	gap: 16px;

	p {
		font-size: 1.05rem;
		line-height: 1.7;
		color: var(--vp-c-text-2);
	}
}

/* Call to action */
.cta {
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 28px;
	text-align: center;
}
</style>
