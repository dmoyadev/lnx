<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { ControlSize } from '../helpers';

const props = withDefaults(defineProps<{
	src?: string; /* URL of the picture. When it's missing or fails, the initials or the default slot show */
	name?: string; /* Whose avatar it is. Its initials are the fallback, and it's read by screen readers */
	alt?: string; /* What screen readers read, instead of the name */
	size?: ControlSize | number | string; /* sm, md, lg, px or any CSS length */
	shape?: 'circle' | 'rounded'; /* A circle, or a square with rounded corners */
	status?: 'online' | 'offline' | 'busy' | 'away'; /* A dot in the corner */
}>(), {
	src: undefined,
	name: undefined,
	alt: undefined,
	size: 'md',
	shape: 'circle',
	status: undefined, 
});

defineSlots<{
	default(): unknown; /* Fallback content, like an icon, when there is no picture */
}>();

const SIZES: Record<string, string> = {
	sm: '24px',
	md: '32px',
	lg: '48px', 
};
const cssSize = computed(() => (typeof props.size === 'number' ? `${props.size}px` : SIZES[props.size] ?? props.size));

const failed = ref(false);
watch(() => props.src, () => { failed.value = false; });

const initials = computed(() => (props.name ?? '')
	.trim()
	.split(/\s+/)
	.slice(0, 2)
	.map(word => word[0]?.toUpperCase() ?? '')
	.join(''));
const label = computed(() => [props.alt ?? props.name, props.status].filter(Boolean).join(', ') || undefined);
</script>

<template>
	<span
		class="lnx-avatar"
		:class="`is-${shape}`"
		:style="{ '--lnx-avatar-size': cssSize }"
		:role="label ? 'img' : undefined"
		:aria-label="label"
		:aria-hidden="label ? undefined : 'true'"
	>
		<img
			v-if="src && !failed"
			:src
			alt=""
			@error="failed = true"
		>
		<span
			v-else
			class="fallback"
		>
			<slot>{{ initials }}</slot>
		</span>
		<span
			v-if="status"
			class="status"
			:class="`is-${status}`"
		/>
	</span>
</template>

<style scoped lang="scss">
.lnx-avatar {
	position: relative;
	display: inline-grid;
	place-items: center;
	flex-shrink: 0;
	width: var(--lnx-avatar-size);
	height: var(--lnx-avatar-size);
	border-radius: var(--lnx-radius-circle);
	background: var(--lnx-avatar-bg, var(--lnx-color-gray-bg-accent));
	color: var(--lnx-color-text);
	font-size: calc(var(--lnx-avatar-size) * .4);
	font-weight: var(--lnx-font-weight-bold);
	line-height: 1;
	vertical-align: middle;
	user-select: none;

	&.is-rounded {
		border-radius: calc(var(--lnx-avatar-size) * .25);
	}

	img,
	.fallback {
		width: 100%;
		height: 100%;
		border-radius: inherit;
	}

	img {
		object-fit: cover;
	}

	.fallback {
		display: grid;
		place-items: center;
		overflow: hidden;
	}
}

.status {
	position: absolute;
	right: 0;
	bottom: 0;
	width: max(8px, calc(var(--lnx-avatar-size) * .28));
	height: max(8px, calc(var(--lnx-avatar-size) * .28));
	border: 2px solid var(--lnx-avatar-ring, var(--lnx-color-surface));
	border-radius: var(--lnx-radius-circle);
	background: var(--lnx-color-text-muted);

	&.is-online { background: var(--lnx-color-success); }
	&.is-busy { background: var(--lnx-color-danger); }
	&.is-away { background: var(--lnx-color-warning); }
}
</style>
