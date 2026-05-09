<template>
	<component
		:is="as"
		class="star-border-container"
		:class="className"
		:style="{
			'--sb-color': color,
			'--sb-speed': speed,
			'--sb-thickness': `${thickness}px`,
		}"
	>
		<svg class="sb-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
			<rect
				class="sb-base"
				x="0"
				y="0"
				width="100"
				height="100"
				:rx="radius"
				:ry="radius"
				pathLength="100"
			/>
			<rect
				class="sb-highlight"
				x="0"
				y="0"
				width="100"
				height="100"
				:rx="radius"
				:ry="radius"
				pathLength="100"
				:style="{
					strokeDasharray: `${dashLength} ${100 - dashLength}`,
				}"
			/>
		</svg>
		<slot />
	</component>
</template>

<script setup lang="ts">
import "./StarBorder.css";

withDefaults(
	defineProps<{
		as?: string;
		className?: string;
		color?: string;
		speed?: string;
		thickness?: number;
		radius?: number;
		dashLength?: number;
	}>(),
	{
		as: "div",
		className: "",
		color: "white",
		speed: "6s",
		thickness: 1,
		radius: 20,
		dashLength: 18,
	},
);
</script>

