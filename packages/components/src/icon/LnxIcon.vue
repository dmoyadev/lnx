<script setup lang="ts">
import 'iconify-icon';
import { computed, useAttrs } from 'vue';

const props = defineProps<{
	icon: string; /* Icon name. All Iconify icons are supported, see the full list [https://icon-sets.iconify.design/](here), plus the ones registered in createLnx({ icons }) */
	size?: number | string; /* Display size: a number in px, or any CSS length like '1em' or '2rem' */
	spin?: boolean; /* Rotates the icon forever, like a loader */
	rotate?: number | string; /* Rotation in degrees (90, 180, 270) or any CSS angle like '45deg' */
	flip?: 'horizontal' | 'vertical' | 'both'; /* Mirrors the icon */
}>();

const $attrs = useAttrs();
const iconSize = computed(() => typeof props.size === 'number' ? `${props.size}px` : props.size || '1.4em');
const rotation = computed(() => typeof props.rotate === 'number' ? `${props.rotate}deg` : props.rotate);
const flipValue = computed(() => props.flip === 'both' ? 'horizontal,vertical' : props.flip);
// Decorative unless named: screen readers skip it
const isLabelled = computed(() => Boolean($attrs['aria-label'] || $attrs['aria-labelledby']));
</script>

<template>
	<iconify-icon
		:icon
		:rotate="rotation"
		:flip="flipValue"
		:class="{ 'is-spinning': spin }"
		:role="isLabelled ? 'img' : undefined"
		:aria-hidden="isLabelled ? undefined : 'true'"
		:style="{ fontSize: iconSize }"
	/>
</template>

<style scoped>
.is-spinning {
	animation: spin 1s linear infinite;

	@media (prefers-reduced-motion: reduce) {
		animation-duration: 3s;
	}
}

@keyframes spin {
	to { transform: rotate(360deg); }
}
</style>
