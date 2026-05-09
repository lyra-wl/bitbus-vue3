<template>
	<div ref="rootRef" class="lang-switcher" @click.stop>
		<button
			type="button"
			class="lang-trigger pill-button ghost"
			:aria-expanded="open"
			aria-haspopup="listbox"
			:aria-label="t('language.ariaTrigger')"
			@click="open = !open"
		>
			<span>{{ currentLabel }}</span>
			<span class="lang-chevron" aria-hidden="true">▾</span>
		</button>
		<ul v-show="open" class="lang-menu" role="listbox" :aria-label="t('language.ariaList')">
			<li v-for="opt in options" :key="opt.code" role="none">
				<button
					type="button"
					class="lang-option"
					role="option"
					:aria-selected="locale === opt.code"
					@click="select(opt.code)"
				>
					{{ opt.label }}
				</button>
			</li>
		</ul>
	</div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { useI18n } from "vue-i18n";
import { persistLocale, type AppLocale } from "../i18n";

const { locale, t } = useI18n();

const open = ref(false);
const rootRef = ref<HTMLElement | null>(null);

const options = [
	{ code: "en" as const, label: "English" },
	{ code: "zh-CN" as const, label: "中文" },
];

const currentLabel = computed(
	() => options.find((o) => o.code === locale.value)?.label ?? "English",
);

function syncDocument() {
	const l = locale.value;
	document.documentElement.lang = l === "zh-CN" ? "zh-CN" : "en";
	document.title = t("meta.title");
}

function select(code: AppLocale) {
	locale.value = code;
	persistLocale(code);
	open.value = false;
	syncDocument();
}

function onDocumentClick(e: MouseEvent) {
	if (!rootRef.value?.contains(e.target as Node)) open.value = false;
}

onMounted(() => {
	syncDocument();
	document.addEventListener("click", onDocumentClick);
});

onUnmounted(() => {
	document.removeEventListener("click", onDocumentClick);
});

watch(locale, syncDocument);
</script>

<style scoped>
.lang-switcher {
	position: relative;
	display: inline-flex;
}

.lang-trigger {
	gap: 8px;
	padding-inline: 22px;
}

.lang-chevron {
	font-size: 0.65em;
	opacity: 0.85;
}

.lang-menu {
	position: absolute;
	z-index: 50;
	top: calc(100% + 8px);
	left: 0;
	min-width: 100%;
	margin: 0;
	padding: 8px 0;
	border: 1.5px solid rgba(255, 255, 255, 0.9);
	border-radius: 20px;
	background: rgba(4, 8, 20, 0.96);
	backdrop-filter: blur(10px);
	list-style: none;
	box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
}

.lang-option {
	display: block;
	width: 100%;
	padding: 12px 22px;
	border: 0;
	background: transparent;
	color: #fff;
	font: inherit;
	font-size: 18px;
	font-weight: 600;
	text-align: left;
	cursor: pointer;
	white-space: nowrap;
}

.lang-option:hover,
.lang-option:focus-visible {
	background: rgba(255, 255, 255, 0.08);
	outline: none;
}

.pill-button,
.pill-button.ghost {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-height: 54px;
	padding: 0 30px;
	border-radius: 999px;
	font: inherit;
	font-size: 18px;
	font-weight: 700;
	white-space: nowrap;
	cursor: pointer;
}

.pill-button.ghost {
	border: 1.5px solid rgba(255, 255, 255, 0.9);
	background: transparent;
	color: #fff;
}

@media (max-width: 720px) {
	.lang-switcher,
	.lang-trigger {
		width: 100%;
	}

	.lang-trigger {
		min-height: 46px;
		padding-inline: 18px;
		font-size: 15px;
	}

	.lang-menu {
		border-radius: 16px;
	}

	.lang-option {
		padding: 11px 18px;
		font-size: 15px;
	}
}
</style>
