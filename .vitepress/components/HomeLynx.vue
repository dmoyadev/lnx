<script setup lang="ts">
import { onMounted, ref, useId } from 'vue';
import { useEventListener } from '../../packages/components/src/shortcuts';

/* A lynx peeking over the edge of whatever is under it, with eyes that follow the pointer */
const root = ref<SVGSVGElement>();
const look = ref({
	x: 0,
	y: 0,
});
const id = useId();

/* Outer corners a little up, like a cat's, and the liner flicking out of them */
const EYES = [
	{
		side: 'left',
		cx: 75,
		tilt: 6,
		flick: 'M62.5 75 Q57 73 54 68',
	},
	{
		side: 'right',
		cx: 125,
		tilt: -6,
		flick: 'M137.5 75 Q143 73 146 68',
	},
];

let isStill = true;
onMounted(() => isStill = matchMedia('(prefers-reduced-motion: reduce)').matches);

/* globalThis, not window: window doesn't exist while the page is rendered on the server */
useEventListener(globalThis as unknown as Window, 'pointermove', (event) => {
	const box = root.value?.getBoundingClientRect();
	if(isStill || !box) {
		return;
	}
	const dx = event.clientX - (box.left + box.width / 2);
	const dy = event.clientY - (box.top + box.height / 2);
	const distance = Math.hypot(dx, dy) || 1;
	/* Close to the face the pupils barely move, so they don't jitter */
	const reach = Math.min(1, distance / 160);
	look.value = {
		x: dx / distance * 5 * reach,
		y: dy / distance * 3.5 * reach,
	};
}, { passive: true });
</script>

<template>
	<svg
		ref="root"
		class="lynx"
		viewBox="0 -4 200 144"
		aria-hidden="true"
	>
		<defs>
			<radialGradient
				:id="`${id}-iris`"
				cx="50%"
				cy="40%"
				r="60%"
			>
				<stop
					offset="0%"
					stop-color="#f8e7a6"
				/>
				<stop
					offset="100%"
					stop-color="#d9a441"
				/>
			</radialGradient>
			<clipPath
				v-for="eye in EYES"
				:id="`${id}-${eye.side}`"
				:key="eye.side"
			>
				<ellipse
					:cx="eye.cx"
					cy="77"
					rx="13"
					ry="12"
					:transform="`rotate(${eye.tilt} ${eye.cx} 77)`"
				/>
			</clipPath>
		</defs>

		<!-- Ears: dark rims, long black tufts and white fluff inside -->
		<g class="ear">
			<path
				class="tuft"
				d="M44.5 22 Q43 10 37 0 M45 22 Q47 13 51 6"
			/>
			<path
				class="fur"
				d="M40 80 L44.5 21 L88 48 Z"
			/>
			<path
				class="inner"
				d="M49 66 L48.5 32 L76 50 Z"
			/>
			<path
				class="fluff"
				d="M56 62 Q52 52 54 44 M62 58 Q60 50 63 45"
			/>
			<path
				class="rim"
				d="M42.5 56 L44.5 21 L66 34"
			/>
		</g>
		<g class="ear is-twitchy">
			<path
				class="tuft"
				d="M155.5 22 Q157 10 163 0 M155 22 Q153 13 149 6"
			/>
			<path
				class="fur"
				d="M160 80 L155.5 21 L112 48 Z"
			/>
			<path
				class="inner"
				d="M151 66 L151.5 32 L124 50 Z"
			/>
			<path
				class="fluff"
				d="M144 62 Q148 52 146 44 M138 58 Q140 50 137 45"
			/>
			<path
				class="rim"
				d="M157.5 56 L155.5 21 L134 34"
			/>
		</g>

		<!-- Head, with the ruff flaring into two points on each cheek and cut by the edge it hides behind -->
		<path
			class="fur"
			d="M100 40 C138 40 162 58 164 84 C172 92 178 98 182 104 C174 104 170 104 166 103 C172 110 176 116 180 122 L20 122 C24 116 28 110 34 103 C30 104 26 104 18 104 C22 98 28 92 36 84 C38 58 62 40 100 40 Z"
		/>
		<path
			class="stripes"
			d="M93 50 Q91 56 93 62 M100 47 V60 M107 50 Q109 56 107 62 M148 92 Q156 95 162 100 M150 106 Q156 110 162 116 M52 92 Q44 95 38 100 M50 106 Q44 110 38 116"
		/>
		<g class="spots">
			<circle
				cx="56"
				cy="64"
				r="1.8"
			/>
			<circle
				cx="47"
				cy="74"
				r="1.5"
			/>
			<circle
				cx="144"
				cy="64"
				r="1.8"
			/>
			<circle
				cx="153"
				cy="74"
				r="1.5"
			/>
		</g>
		<ellipse
			class="blush"
			cx="56"
			cy="96"
			rx="7"
			ry="3.6"
		/>
		<ellipse
			class="blush"
			cx="144"
			cy="96"
			rx="7"
			ry="3.6"
		/>

		<g
			v-for="eye in EYES"
			:key="eye.side"
		>
			<ellipse
				class="eye-rim"
				:cx="eye.cx"
				cy="77"
				rx="16"
				ry="15"
				:transform="`rotate(${eye.tilt} ${eye.cx} 77)`"
			/>
			<g class="eye">
				<ellipse
					:fill="`url(#${id}-iris)`"
					:cx="eye.cx"
					cy="77"
					rx="13"
					ry="12"
					:transform="`rotate(${eye.tilt} ${eye.cx} 77)`"
				/>
				<g :clip-path="`url(#${id}-${eye.side})`">
					<ellipse
						class="pupil"
						:cx="eye.cx"
						cy="77"
						rx="5"
						ry="8"
						:style="{ transform: `translate(${look.x}px, ${look.y}px)` }"
					/>
					<!-- The light doesn't move with the pupil -->
					<circle
						class="glint"
						:cx="eye.cx + 4"
						cy="72.5"
						r="3"
					/>
					<circle
						class="glint"
						:cx="eye.cx - 4"
						cy="82"
						r="1.4"
					/>
				</g>
				<ellipse
					class="liner"
					:cx="eye.cx"
					cy="77"
					rx="13"
					ry="12"
					:transform="`rotate(${eye.tilt} ${eye.cx} 77)`"
				/>
				<path
					class="liner"
					:d="eye.flick"
				/>
			</g>
		</g>

		<!-- Muzzle -->
		<g class="muzzle">
			<ellipse
				cx="92"
				cy="102"
				rx="10"
				ry="7.5"
			/>
			<ellipse
				cx="108"
				cy="102"
				rx="10"
				ry="7.5"
			/>
			<ellipse
				cx="100"
				cy="111"
				rx="8"
				ry="5.5"
			/>
		</g>
		<g class="whisker-dots">
			<circle
				cx="88"
				cy="100"
				r=".9"
			/>
			<circle
				cx="92"
				cy="103.5"
				r=".9"
			/>
			<circle
				cx="86"
				cy="104.5"
				r=".9"
			/>
			<circle
				cx="112"
				cy="100"
				r=".9"
			/>
			<circle
				cx="108"
				cy="103.5"
				r=".9"
			/>
			<circle
				cx="114"
				cy="104.5"
				r=".9"
			/>
		</g>
		<path
			class="whiskers"
			d="M117 101 Q132 96 150 95 M117 104.5 Q134 104 152 107 M83 101 Q68 96 50 95 M83 104.5 Q66 104 48 107"
		/>
		<path
			class="nose"
			d="M93 91 L107 91 Q108.5 92 107.5 94 L101.5 99 Q100 100 98.5 99 L92.5 94 Q91.5 92 93 91 Z"
		/>
		<path
			class="mouth"
			d="M100 99 V103 M100 103 Q95.5 108 91 104.5 M100 103 Q104.5 108 109 104.5"
		/>

		<!-- Paws over the edge, toes curled -->
		<g class="paws">
			<path d="M42 132 V121 Q42 111 58 111 Q74 111 74 121 V132 Q68.7 137 63.3 132 Q58 137 52.7 132 Q47.3 137 42 132 Z" />
			<path d="M126 132 V121 Q126 111 142 111 Q158 111 158 121 V132 Q152.7 137 147.3 132 Q142 137 136.7 132 Q131.3 137 126 132 Z" />
			<path
				class="toes"
				d="M52.7 132 V127.5 M63.3 132 V127.5 M136.7 132 V127.5 M147.3 132 V127.5"
			/>
		</g>
	</svg>
</template>

<style scoped lang="scss">
.lynx {
	--lynx-cream: #fbf4e6;
	--lynx-ink: var(--lnx-color-gray-10);
	overflow: visible;
	pointer-events: none;
}

.fur {
	fill: var(--lnx-color-primary);
	/* Same color stroke rounds every corner of the silhouette */
	stroke: var(--lnx-color-primary);
	stroke-width: 3;
	stroke-linejoin: round;
	transition: fill 400ms, stroke 400ms;
}

.inner,
.spots {
	fill: var(--lnx-color-primary-dark);
	transition: fill 400ms;
}

.tuft,
.rim,
.stripes,
.liner,
.mouth,
.fluff,
.whiskers {
	fill: none;
	stroke-linecap: round;
	stroke-linejoin: round;
}

.tuft {
	stroke: var(--lynx-ink);
	stroke-width: 3.4;
}

.rim {
	stroke: var(--lynx-ink);
	stroke-width: 2.6;
}

.fluff {
	stroke: var(--lynx-cream);
	stroke-width: 2;
}

.stripes {
	stroke: var(--lynx-ink);
	stroke-width: 2.4;
	opacity: .4;
}

.blush {
	fill: #ff8a9a;
	opacity: .35;
}

.eye-rim {
	fill: var(--lnx-color-primary-light);
	transition: fill 400ms;
}

.pupil {
	fill: var(--lynx-ink);
	transition: transform 120ms ease-out;
}

.glint {
	fill: #fff;
}

.liner {
	stroke: var(--lynx-ink);
	stroke-width: 2.4;
}

.eye {
	transform-box: fill-box;
	transform-origin: center;
	animation: blink 7s infinite;
}

.muzzle ellipse {
	fill: var(--lynx-cream);
}

.whisker-dots {
	fill: var(--lynx-ink);
	opacity: .45;
}

.whiskers {
	stroke: #fff;
	stroke-width: 1.1;
	opacity: .85;
}

.nose {
	fill: #e38b8b;
	stroke: #b45d5d;
	stroke-width: 1;
	stroke-linejoin: round;
}

.mouth {
	stroke: var(--lynx-ink);
	stroke-width: 1.8;
}

.paws {
	path {
		fill: var(--lnx-color-primary-light);
		stroke: var(--lnx-color-primary-dark);
		stroke-width: 1.6;
		stroke-linejoin: round;
		transition: fill 400ms;
	}

	.toes {
		fill: none;
		stroke-linecap: round;
	}
}

.ear.is-twitchy {
	transform-box: fill-box;
	transform-origin: 25% 85%;
	animation: twitch 9s 2s infinite;
}

@keyframes blink {
	0%, 93%, 100% { transform: scaleY(1); }
	95% { transform: scaleY(.1); }
}

@keyframes twitch {
	0%, 88%, 100% { transform: rotate(0); }
	90% { transform: rotate(8deg); }
	92% { transform: rotate(0); }
	94% { transform: rotate(5deg); }
	96% { transform: rotate(0); }
}

@media (prefers-reduced-motion: reduce) {
	.eye,
	.ear.is-twitchy {
		animation: none;
	}
}
</style>
