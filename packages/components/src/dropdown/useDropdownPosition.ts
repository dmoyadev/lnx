import { nextTick, onMounted, onUnmounted, Ref } from 'vue';
import { DROPDOWN_PLACEMENTS, DROPDOWN_WIDTHS, DropdownPlacement, DropdownWidth } from './types';

interface DropdownPositionOptions {
	offsetX?: number;
	offsetY?: number;
	width?: DropdownWidth;
	placement?: DropdownPlacement;
}

export function useDropdownPosition($dropdown: Ref<HTMLElement>, $handler: Ref<HTMLElement>, options: DropdownPositionOptions = {}) {
	async function calculatePosition() {
		const { offsetX = 0, offsetY = 0, width = DROPDOWN_WIDTHS.ANCHOR } = options;
		await nextTick();
		if (!$dropdown.value || !$handler.value) {
			return;
		}

		const handlerPosition = $handler.value.getBoundingClientRect();

		$dropdown.value.style.width = width === DROPDOWN_WIDTHS.ANCHOR ? `${handlerPosition.width}px` : '';
		$dropdown.value.style.minWidth = width === DROPDOWN_WIDTHS.MIN_ANCHOR ? `${handlerPosition.width}px` : '';

		const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
		const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
		const { offsetWidth, offsetHeight } = $dropdown.value;
		const [side, align = 'center'] = (options.placement ?? DROPDOWN_PLACEMENTS.BOTTOM_START).split('-');

		const alignedX = {
			start: handlerPosition.left,
			center: handlerPosition.left + (handlerPosition.width - offsetWidth) / 2,
			end: handlerPosition.right - offsetWidth,
		}[align] ?? handlerPosition.left;
		// Keep it inside the viewport when it is wider than the handler
		const x = Math.max(0, Math.min(alignedX + offsetX, viewportWidth - offsetWidth));

		const below = handlerPosition.bottom + offsetY;
		// A negative offsetY compensates content below the handler (helper/error messages), so it does not apply above it
		const above = handlerPosition.top - Math.max(offsetY, 0) - offsetHeight;
		// Flip to the other side when it doesn't fit and the other side has room
		const fitsBelow = below + offsetHeight <= viewportHeight;
		const fitsAbove = above >= 0;
		const y = side === 'top'
			? (fitsAbove || !fitsBelow ? above : below)
			: (fitsBelow || !fitsAbove ? below : above);

		$dropdown.value.style.transform = `translate(${x}px, ${y}px)`;
		$dropdown.value.dataset.side = y === above ? 'top' : 'bottom';
	}

	let resizeObserver: ResizeObserver | undefined;
	onMounted(() => {
		addEventListener('resize', calculatePosition);
		// capture: also scrolls of inner containers
		addEventListener('scroll', calculatePosition, {
			capture: true,
			passive: true,
		});
		if ($handler.value && typeof ResizeObserver !== 'undefined') {
			resizeObserver = new ResizeObserver(calculatePosition);
			resizeObserver.observe($handler.value);
		}
	});
	onUnmounted(() => {
		removeEventListener('resize', calculatePosition);
		removeEventListener('scroll', calculatePosition, { capture: true });
		// Unmounted before onMounted ran (async parent, fast navigation): there may be no observer
		resizeObserver?.disconnect();
		resizeObserver = undefined;
	});

	return { calculatePosition };
}