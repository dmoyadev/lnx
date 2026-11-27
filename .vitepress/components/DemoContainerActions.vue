<script setup lang="ts">
import {
	BUTTON_MODES,
	BUTTON_SHAPES,
	BUTTON_VARIANTS,
	LnxButton,
} from '../../packages/components/src';
import { LnxIcon } from '../../packages/components/src/icon';

defineEmits<{ reset: [] }>();

const isDark = defineModel<boolean>('isDark', { default: true });
const showCode = defineModel<boolean>('showCode', { default: false });
</script>

<template>
	<aside>
		<LnxButton
			:variant="BUTTON_VARIANTS.PRIMARY"
			:mode="BUTTON_MODES.OUTLINE"
			@click="showCode = !showCode"
		>
			<template #prefix>
				<LnxIcon :icon="showCode ? 'mynaui:code-square' : 'mynaui:code-square-solid'" />
			</template>
			{{ showCode ? 'Hide code' : 'Show code' }}
		</LnxButton>

		<LnxButton
			:variant="BUTTON_VARIANTS.PRIMARY"
			:shape="BUTTON_SHAPES.ICON"
			:mode="BUTTON_MODES.OUTLINE"
			aria-label="Dark mode"
			:aria-pressed="isDark"
			@click="isDark = !isDark"
		>
			<LnxIcon :icon="isDark ? 'tdesign:mode-dark' : 'iconamoon:mode-light-bold'" />
		</LnxButton>

		<LnxButton
			:variant="BUTTON_VARIANTS.PRIMARY"
			:shape="BUTTON_SHAPES.ICON"
			:mode="BUTTON_MODES.OUTLINE"
			aria-label="Reset"
			@click="$emit('reset')"
		>
			<LnxIcon icon="ix:hard-reset" />
		</LnxButton>
	</aside>
</template>

<style scoped lang="scss">
aside {
	display: flex;
	gap: 8px;
}
</style>