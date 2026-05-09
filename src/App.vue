<template>
	<FluidShell>
		<Home />
	</FluidShell>
</template>

<script setup lang="ts">
// biome-ignore lint/correctness/noUnusedImports: Vue template consumes script setup bindings.
import FluidShell from "./components/FluidShell.vue";
import Home from "./views/home.vue";
</script>
