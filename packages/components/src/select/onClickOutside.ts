import { onMounted, onUnmounted, Ref, toValue } from 'vue';

type Target = Ref<HTMLElement | null | undefined> | HTMLElement | null | undefined;

/* Calls back when a press ends outside all the given elements, like the trigger and the content of a dropdown */
export function onClickOutside(elements: Target | Target[], callbackOutside: () => void) {
	const targets = Array.isArray(elements) ? elements : [elements];

	function onClickOutside(event: MouseEvent | TouchEvent) {
		const clickedEl = event.target as Node | null;
		if(!clickedEl) { return; }

		if(targets.some(target => toValue(target)?.contains(clickedEl))) {
			return;
		}

		callbackOutside();
	}

	onMounted(() => {
		window.addEventListener('mouseup', onClickOutside);
		window.addEventListener('touchend', onClickOutside);
	});

	onUnmounted(() => {
		window.removeEventListener('mouseup', onClickOutside);
		window.removeEventListener('touchend', onClickOutside);
	});
}
