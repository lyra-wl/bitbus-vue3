import vue from "@vitejs/plugin-vue"
import { defineConfig } from "vite"

import { cloudflare } from "@cloudflare/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
	plugins: [vue(), cloudflare()],
	publicDir: "src/public",
})