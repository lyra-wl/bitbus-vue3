<template>
	<div ref="shellRef" class="fluid-shell">
		<div ref="innerRef" class="fluid-inner">
			<slot />
		</div>
	</div>
</template>

<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from "vue";

/** Reference layout width (px): viewports between mobile and this scale down proportionally. */
const DESIGN_WIDTH = 1440;
/** Same breakpoint as `home.vue` @media (max-width: 720px) — native mobile layout, no zoom. */
const MOBILE_BREAKPOINT = 720;

const shellRef = ref<HTMLElement | null>(null);
const innerRef = ref<HTMLElement | null>(null);

function zoomSupported(): boolean {
	return typeof CSS !== "undefined" && CSS.supports?.("zoom", "1") === true;
}

function clearFluidStyles(inner: HTMLElement) {
	inner.style.removeProperty("zoom");
	inner.style.removeProperty("transform");
	inner.style.removeProperty("width");
	inner.style.removeProperty("max-width");
	inner.style.removeProperty("margin");
}

function syncLayout() {
	const inner = innerRef.value;
	const shell = shellRef.value;
	if (!inner || !shell) return;

	shell.style.minHeight = "";

	const w = Math.min(
		window.innerWidth || Number.POSITIVE_INFINITY,
		document.documentElement.clientWidth || Number.POSITIVE_INFINITY,
		window.visualViewport?.width || Number.POSITIVE_INFINITY,
	);

	if (
		w <= MOBILE_BREAKPOINT ||
		window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT}px)`).matches
	) {
		clearFluidStyles(inner);
		inner.style.width = "100%";
		shell.classList.remove("fluid-shell--scaled");
		return;
	}

	if (w >= DESIGN_WIDTH) {
		clearFluidStyles(inner);
		inner.style.width = "100%";
		shell.classList.remove("fluid-shell--scaled");
		return;
	}

	const factor = w / DESIGN_WIDTH;

	if (zoomSupported()) {
		shell.classList.remove("fluid-shell--scaled");
		(inner.style as CSSStyleDeclaration & { zoom?: string }).zoom =
			String(factor);
		inner.style.width = `${DESIGN_WIDTH}px`;
		inner.style.maxWidth = "";
		inner.style.margin = "0 auto";
		inner.style.removeProperty("transform");
		return;
	}

	shell.classList.add("fluid-shell--scaled");

	inner.style.removeProperty("zoom");
	inner.style.width = `${DESIGN_WIDTH}px`;
	inner.style.maxWidth = "";
	inner.style.margin = "0";
	inner.style.transform = `scale(${factor})`;
	inner.style.transformOrigin = "top center";

	void inner.offsetHeight;
	requestAnimationFrame(() => {
		const rect = inner.getBoundingClientRect();
		shell.style.minHeight = `${rect.height}px`;
	});
}

function onResize() {
	nextTick(() => syncLayout());
}

onMounted(() => {
	syncLayout();
	window.addEventListener("resize", onResize, { passive: true });
	window.addEventListener("orientationchange", onResize);
});

onUnmounted(() => {
	window.removeEventListener("resize", onResize);
	window.removeEventListener("orientationchange", onResize);
});
</script>

<style scoped>
.fluid-shell {
	width: 100%;
	overflow-x: clip;
}

.fluid-shell--scaled {
	display: flex;
	justify-content: center;
}

.fluid-inner {
	min-height: 0;
	flex: 0 0 auto;
}

@media (max-width: 720px) {
	.fluid-shell {
		min-height: 0 !important;
		overflow-x: hidden;
	}

	.fluid-inner {
		width: 100% !important;
		max-width: 100% !important;
		margin: 0 auto !important;
		zoom: 1 !important;
		transform: none !important;
	}
}
</style>
