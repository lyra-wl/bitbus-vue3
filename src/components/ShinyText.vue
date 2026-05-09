<template>
	<span
		class="shiny-text"
		:class="className"
		:style="style"
		@mouseenter="onMouseEnter"
		@mouseleave="onMouseLeave"
	>
		{{ text }}
	</span>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import "./ShinyText.css";

const props = withDefaults(
	defineProps<{
		text: string;
		disabled?: boolean;
		speed?: number;
		delay?: number;
		color?: string;
		shineColor?: string;
		spread?: number;
		yoyo?: boolean;
		pauseOnHover?: boolean;
		direction?: "left" | "right";
		className?: string;
	}>(),
	{
		disabled: false,
		speed: 2,
		delay: 0,
		color: "#b5b5b5",
		shineColor: "#ffffff",
		spread: 120,
		yoyo: false,
		pauseOnHover: false,
		direction: "left",
		className: "",
	},
);

const isPaused = ref(false);
const bgPos = ref("150% center");

let rafId: number | null = null;
let elapsed = 0;
let lastTime: number | null = null;

const directionSign = computed(() => (props.direction === "left" ? 1 : -1));

const gradient = computed(() => {
	return `linear-gradient(${props.spread}deg, ${props.color} 0%, ${props.color} 35%, ${props.shineColor} 50%, ${props.color} 65%, ${props.color} 100%)`;
});

// biome-ignore lint/correctness/noUnusedVariables: used in template
const style = computed(() => ({
	backgroundImage: gradient.value,
	backgroundSize: "200% auto",
	backgroundPosition: bgPos.value,
	WebkitBackgroundClip: "text",
	backgroundClip: "text",
	WebkitTextFillColor: "transparent",
}));

function step(time: number) {
	rafId = requestAnimationFrame(step);

	if (props.disabled || isPaused.value) {
		lastTime = null;
		return;
	}

	if (lastTime === null) {
		lastTime = time;
		return;
	}

	const delta = time - lastTime;
	lastTime = time;
	elapsed += delta;

	const animationDuration = props.speed * 1000;
	const delayDuration = props.delay * 1000;

	if (animationDuration <= 0) return;

	const cycleDuration = animationDuration + delayDuration;
	if (cycleDuration <= 0) return;

	const cycleTime = elapsed % (props.yoyo ? cycleDuration * 2 : cycleDuration);

	let progress = 0;

	if (props.yoyo) {
		if (cycleTime < animationDuration) {
			progress = (cycleTime / animationDuration) * 100;
			progress = directionSign.value === 1 ? progress : 100 - progress;
		} else if (cycleTime < cycleDuration) {
			progress = directionSign.value === 1 ? 100 : 0;
		} else if (cycleTime < cycleDuration + animationDuration) {
			const reverseTime = cycleTime - cycleDuration;
			const p = 100 - (reverseTime / animationDuration) * 100;
			progress = directionSign.value === 1 ? p : 100 - p;
		} else {
			progress = directionSign.value === 1 ? 0 : 100;
		}
	} else {
		if (cycleTime < animationDuration) {
			progress = (cycleTime / animationDuration) * 100;
			progress = directionSign.value === 1 ? progress : 100 - progress;
		} else {
			progress = directionSign.value === 1 ? 100 : 0;
		}
	}

	// p=0 -> 150% (shine off right), p=100 -> -50% (shine off left)
	bgPos.value = `${150 - progress * 2}% center`;
}

function start() {
	stop();
	elapsed = 0;
	lastTime = null;
	rafId = requestAnimationFrame(step);
}

function stop() {
	if (rafId !== null) {
		cancelAnimationFrame(rafId);
		rafId = null;
	}
}

// biome-ignore lint/correctness/noUnusedVariables: used in template
function onMouseEnter() {
	if (props.pauseOnHover) isPaused.value = true;
}

// biome-ignore lint/correctness/noUnusedVariables: used in template
function onMouseLeave() {
	if (props.pauseOnHover) isPaused.value = false;
}

watch(
	() => props.direction,
	() => start(),
);

watch(
	() => [
		props.disabled,
		props.speed,
		props.delay,
		props.spread,
		props.yoyo,
		props.color,
		props.shineColor,
	],
	() => start(),
);

onMounted(() => start());
onUnmounted(() => stop());
</script>

