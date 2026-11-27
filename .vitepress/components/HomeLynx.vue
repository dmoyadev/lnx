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
		x: dx / distance * 4 * reach,
		y: dy / distance * 3 * reach,
	};
}, { passive: true });
</script>

<template>
	<svg
		ref="root"
		class="lynx"
		viewBox="0 -16 160 104"
		aria-hidden="true"
	>
		<defs>
			<clipPath :id="`${id}-left`"><ellipse
				cx="60"
				cy="50"
				rx="10"
				ry="7"
				transform="rotate(-10 60 50)"
			/></clipPath>
			<clipPath :id="`${id}-right`"><ellipse
				cx="100"
				cy="50"
				rx="10"
				ry="7"
				transform="rotate(10 100 50)"
			/></clipPath>
		</defs>

		<!-- Ears, with their tufts -->
		<path
			class="tuft"
			d="M38 4 Q35 -6 31 -14 M38 4 Q39 -5 42 -10"
		/>
		<path
			class="tuft"
			d="M122 4 Q125 -6 129 -14 M122 4 Q121 -5 118 -10"
		/>
		<path
			class="fur"
			d="M28 46 L38 2 L66 28 Z M132 46 L122 2 L94 28 Z"
			stroke-linejoin="round"
		/>
		<path
			class="inner"
			d="M38 36 L40 14 L56 30 Z M122 36 L120 14 L104 30 Z"
		/>

		<!-- Head, cut by the edge it hides behind -->
		<path
			class="fur"
			d="M16 72 C16 34 46 18 80 18 C114 18 144 34 144 72 Z"
		/>
		<path
			class="stripes"
			d="M72 24 Q70 30 72 36 M80 22 V34 M88 24 Q90 30 88 36"
		/>

		<g
			v-for="eye in [{ cx: 60, side: 'left', tilt: -10 }, { cx: 100, side: 'right', tilt: 10 }]"
			:key="eye.side"
			class="eye"
		>
			<ellipse
				class="iris"
				:cx="eye.cx"
				cy="50"
				rx="10"
				ry="7"
				:transform="`rotate(${eye.tilt} ${eye.cx} 50)`"
			/>
			<g :clip-path="`url(#${id}-${eye.side})`">
				<g :style="{ transform: `translate(${look.x}px, ${look.y}px)` }">
					<ellipse
						class="pupil"
						:cx="eye.cx"
						cy="50"
						rx="2.6"
						ry="5.4"
					/>
					<circle
						class="glint"
						:cx="eye.cx + 1.6"
						cy="47"
						r="1.3"
					/>
				</g>
			</g>
			<ellipse
				class="liner"
				:cx="eye.cx"
				cy="50"
				rx="10"
				ry="7"
				:transform="`rotate(${eye.tilt} ${eye.cx} 50)`"
			/>
		</g>

		<!-- Paws over the edge -->
		<g class="paws">
			<rect
				x="34"
				y="64"
				width="30"
				height="18"
				rx="9"
			/>
			<rect
				x="96"
				y="64"
				width="30"
				height="18"
				rx="9"
			/>
			<path d="M42 75 v5 M49 75 v6 M56 75 v5 M104 75 v5 M111 75 v6 M118 75 v5" />
		</g>
	</svg>
</template>

<style scoped lang="scss">
.lynx {
	overflow: visible;
	pointer-events: none;
}

.fur {
	fill: var(--lnx-color-primary);
	stroke: var(--lnx-color-primary);
	stroke-width: 2;
	transition: fill 400ms, stroke 400ms;
}

.inner {
	fill: var(--lnx-color-primary-dark);
	transition: fill 400ms;
}

.tuft,
.stripes,
.liner {
	fill: none;
	stroke: var(--lnx-color-gray-10);
	stroke-linecap: round;
}

.tuft {
	stroke-width: 3;
}

.stripes {
	stroke-width: 2.4;
	opacity: .45;
}

.liner {
	stroke-width: 2.2;
}

/* Amber, like the real ones, in every theme */
.iris {
	fill: #ead98a;
}

.pupil {
	fill: var(--lnx-color-gray-10);
}

.glint {
	fill: #fff;
}

.eye {
	transform-box: fill-box;
	transform-origin: center;
	animation: blink 7s infinite;

	g g {
		transition: transform 120ms ease-out;
	}
}

.paws {
	rect {
		fill: var(--lnx-color-primary-light);
		stroke: var(--lnx-color-primary-dark);
		stroke-width: 1.5;
		transition: fill 400ms;
	}

	path {
		fill: none;
		stroke: var(--lnx-color-primary-dark);
		stroke-width: 1.5;
		stroke-linecap: round;
	}
}

@keyframes blink {
	0%, 93%, 100% { transform: scaleY(1); }
	95% { transform: scaleY(.1); }
}

@media (prefers-reduced-motion: reduce) {
	.eye {
		animation: none;
	}
}
</style>
