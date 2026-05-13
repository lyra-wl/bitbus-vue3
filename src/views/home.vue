<template>
	<main class="bitbus-page">
		<section class="hero-section">
			<div class="stars" aria-hidden="true">
				<Particles
					:particle-colors="heroParticleColors"
					:particle-count="200"
					:particle-spread="10"
					:speed="0.1"
					:particle-base-size="150"
					:move-particles-on-hover="true"
					:alpha-particles="false"
					:disable-rotation="false"
					:pixel-ratio="heroParticlePixelRatio"
				/>
			</div>

			<header class="site-header">
				<a class="brand" href="#" :aria-label="t('nav.brandAria')">
					<img class="header-logo" :src="footerLogo" alt="BitBus" />
				</a>

				<nav class="desktop-nav" :aria-label="t('nav.primaryAria')">
					<a href="#c2c">{{ t("nav.c2c") }}</a>
					<a href="#orders">{{ t("nav.orderTicket") }}</a>
					<a href="#orders">{{ t("nav.orders") }}</a>
				</nav>

				<div class="header-actions">
					<LanguageSwitcher />
					<button type="button" class="pill-button ghost connect-button">
						<span class="link-icon" aria-hidden="true"></span>
						{{ t("nav.connect") }}
					</button>
					<a
						class="pill-button light"
						href="https://turingwallet.xyz/"
						target="_blank"
						rel="noopener noreferrer"
					>
						{{ t("nav.download") }}
					</a>
				</div>

				<div ref="mobileMenuRef" class="mobile-header-menu">
					<button
						type="button"
						class="mobile-menu-trigger"
						:aria-expanded="mobileMenuOpen"
						:aria-label="t('nav.primaryAria')"
						@click="mobileMenuOpen = !mobileMenuOpen"
					>
						<span class="mobile-menu-lines" aria-hidden="true"></span>
					</button>
					<div v-show="mobileMenuOpen" class="mobile-menu-panel">
						<a href="#c2c" @click="mobileMenuOpen = false">{{ t("nav.c2c") }}</a>
						<a href="#orders" @click="mobileMenuOpen = false">{{
							t("nav.orderTicket")
						}}</a>
						<a href="#orders" @click="mobileMenuOpen = false">{{
							t("nav.orders")
						}}</a>
						<div class="mobile-menu-lang">
							<LanguageSwitcher />
						</div>
						<button
							type="button"
							class="mobile-menu-text-button"
							@click="mobileMenuOpen = false"
						>
							{{ t("nav.connect") }}
						</button>
						<a
							class="mobile-menu-link"
							href="https://turingwallet.xyz/"
							target="_blank"
							rel="noopener noreferrer"
							@click="mobileMenuOpen = false"
						>
							{{ t("nav.download") }}
						</a>
					</div>
				</div>
			</header>

			<div class="hero-copy">
				<h1>
					<span class="hero-title-line hero-title-line-1">{{
						t("hero.titleLine1")
					}}</span>
					<span class="hero-title-line hero-title-line-2">{{
						t("hero.titleLine2")
					}}</span>
				</h1>
				<p>
					{{ t("hero.subtitle") }}
				</p>
				<div class="hero-buttons">
					<a
						class="outline-button"
						href="https://dev.bitbus.net/"
						target="_blank"
						rel="noopener noreferrer"
					>{{ t("hero.launchApp") }}</a>
					<a
						class="outline-button"
						href="https://bitbus.net/"
						target="_blank"
						rel="noopener noreferrer"
					>{{ t("hero.watchTrade") }}</a>
				</div>
			</div>

			<div id="c2c" class="intro-panel">
				<div>
					<p>{{ t("intro.line1") }}</p>
					<p>{{ t("intro.line2") }}</p>
				</div>
			</div>

			<section class="selling-section" aria-labelledby="selling-title">
				<SectionTitle id="selling-title">{{ t("selling.title") }}</SectionTitle>
				<div class="selling-grid">
					<article
						v-for="(point, index) in sellingPoints"
						:key="`sp-${index}`"
						class="selling-card"
						:class="[
							`selling-card-${index + 1}`,
							{ 'is-hovered': hoveredSellingIndex === index },
						]"
						@mouseenter="onSellingEnter(index, $event)"
						@mousemove="onSellingMove($event)"
						@mouseleave="onSellingLeave"
					>
						<div class="selling-content">
							<span class="selling-text">{{ point }}</span>
						</div>
					</article>
				</div>
			</section>
		</section>

			<section class="users-section" aria-labelledby="users-title">
				<SectionTitle id="users-title" variant="dark">{{
					t("users.title")
				}}</SectionTitle>
			<div class="audience-grid">
				<article
					v-for="(audience, index) in audiences"
					:key="`aud-${index}`"
					class="audience-card"
				>
					<h3>{{ audience.title }}</h3>
					<p>{{ audience.description }}</p>
				</article>
			</div>
				<svg
					class="audience-orbit"
					viewBox="0 0 1920 260"
					preserveAspectRatio="none"
					aria-hidden="true"
				>
					<defs>
						<linearGradient id="audience-orbit-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
							<stop offset="0%" stop-color="#000" stop-opacity="0.1" />
							<stop offset="16%" stop-color="#000" stop-opacity="0.26" />
							<stop offset="50%" stop-color="#000" stop-opacity="0.7" />
							<stop offset="84%" stop-color="#000" stop-opacity="0.26" />
							<stop offset="100%" stop-color="#000" stop-opacity="0.1" />
						</linearGradient>
						<linearGradient id="audience-orbit-weight" x1="0%" y1="0%" x2="100%" y2="0%">
							<stop offset="0%" stop-color="#000" stop-opacity="0" />
							<stop offset="28%" stop-color="#000" stop-opacity="0.08" />
							<stop offset="50%" stop-color="#000" stop-opacity="0.5" />
							<stop offset="72%" stop-color="#000" stop-opacity="0.08" />
							<stop offset="100%" stop-color="#000" stop-opacity="0" />
						</linearGradient>
					</defs>
					<path class="orbit-line" d="M 80 170 C 480 56 730 32 960 32 C 1190 32 1440 56 1840 170" />
					<path class="orbit-line orbit-line-lower" d="M 80 218 C 480 88 730 32 960 32 C 1190 32 1440 88 1840 218" />
					<path class="orbit-weight" d="M 80 170 C 480 56 730 32 960 32 C 1190 32 1440 56 1840 170" />
					<path class="orbit-weight" d="M 80 218 C 480 88 730 32 960 32 C 1190 32 1440 88 1840 218" />
				</svg>
		</section>

		<section id="faq" class="faq-section" aria-labelledby="faq-title">
			<SectionTitle id="faq-title" variant="dark">{{ t("faq.title") }}</SectionTitle>
			<div class="faq-list">
				<article
					v-for="(item, index) in faqs"
					:key="`faq-${index}`"
					class="faq-item"
				>
					<div class="question-row">
						<div class="qa-label">
							<span class="label-chip dark" aria-hidden="true"></span>
							<strong>{{ t("faq.questionLabel") }}</strong>
						</div>
						<p>{{ item.question }}</p>
					</div>
					<div class="answer-row">
						<div class="qa-label">
							<span class="label-chip light" aria-hidden="true"></span>
							<strong>{{ t("faq.answerLabel") }}</strong>
						</div>
						<p>{{ item.answer }}</p>
					</div>
				</article>
			</div>
		</section>

		<footer class="site-footer">
			<a class="footer-brand" href="#" :aria-label="t('footer.brandAria')">
				<img class="footer-logo" :src="footerLogo" alt="BitBus" />
			</a>
			<p>{{ t("footer.tagline") }}</p>
			<div class="footer-links">
				<div>
					<h2>{{ t("footer.stayConnected") }}</h2>
					<div class="social-list" :aria-label="t('footer.socialAria')">
						<a
							v-for="social in socials"
							:key="social.label"
							:href="social.href"
							target="_blank"
							rel="noopener noreferrer"
							:aria-label="social.label"
						>
							<img :src="social.icon" :alt="social.label" />
						</a>
					</div>
				</div>
				<div>
					<h2>{{ t("footer.support") }}</h2>
					<div class="support-links">
						<a href="#faq">{{ t("footer.faqLink") }}</a>
						<a href="#contact">{{ t("footer.contact") }}</a>
					</div>
				</div>
			</div>
		</footer>
	</main>
</template>

<script setup lang="ts">
// biome-ignore-all lint/correctness/noUnusedVariables: Vue template consumes script setup bindings.
import { computed, defineComponent, h, onMounted, onUnmounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import LanguageSwitcher from "../components/LanguageSwitcher.vue";
import footerIcon1 from "../assets/icons/页脚图标1.svg";
import footerIcon2 from "../assets/icons/页脚图标2.svg";
import footerIcon3 from "../assets/icons/页脚图标3.svg";
import footerIcon4 from "../assets/icons/页脚图标4.svg";
// biome-ignore lint/correctness/noUnusedImports: used in template
import footerLogo from "../assets/底部logo@2x.png";
// biome-ignore lint/correctness/noUnusedImports: used in template
import Particles from "../components/Particles.vue";

const { t, tm } = useI18n();

const heroParticleColors = ["#ffffff"];
const heroParticlePixelRatio = Math.min(
	2,
	typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1,
);

const SectionTitle = defineComponent({
	props: {
		variant: {
			type: String,
			default: "light",
		},
	},
	setup(props, { slots, attrs }) {
		return () =>
			h(
				"h2",
				{
					...attrs,
					class: ["section-title", `section-title-${props.variant}`],
				},
				[
					h("span", { class: "title-beam", "aria-hidden": "true" }),
					h("span", { class: "title-text" }, slots.default?.()),
					h("span", {
						class: "title-beam title-beam-right",
						"aria-hidden": "true",
					}),
				],
			);
	},
});

const sellingPoints = computed(() => tm("sellingPoints") as string[]);

const hoveredSellingIndex = ref<number | null>(null);
const mobileMenuOpen = ref(false);
const mobileMenuRef = ref<HTMLElement | null>(null);
const isMobileViewport = ref(false);

function updateIsMobileViewport() {
	if (typeof window === "undefined") return;
	isMobileViewport.value = window.matchMedia("(max-width: 720px)").matches;
}

function onDocumentPointerDown(e: PointerEvent) {
	if (!mobileMenuOpen.value) return;
	if (mobileMenuRef.value?.contains(e.target as Node)) return;
	mobileMenuOpen.value = false;
}

onMounted(() => {
	document.addEventListener("pointerdown", onDocumentPointerDown);
	updateIsMobileViewport();
	window.addEventListener("resize", updateIsMobileViewport);
});

onUnmounted(() => {
	document.removeEventListener("pointerdown", onDocumentPointerDown);
	window.removeEventListener("resize", updateIsMobileViewport);
});

function onSellingEnter(index: number, e: MouseEvent) {
	if (isMobileViewport.value) return;
	hoveredSellingIndex.value = index;
	onSellingMove(e);
}

function onSellingMove(e: MouseEvent) {
	if (isMobileViewport.value) return;
	const el = e.currentTarget as HTMLElement | null;
	if (!el) return;
	const rect = el.getBoundingClientRect();
	const x = ((e.clientX - rect.left) / rect.width) * 100;
	const y = ((e.clientY - rect.top) / rect.height) * 100;
	el.style.setProperty("--mx", `${x}%`);
	el.style.setProperty("--my", `${y}%`);
}

function onSellingLeave(e: MouseEvent) {
	if (isMobileViewport.value) return;
	const el = e.currentTarget as HTMLElement | null;
	hoveredSellingIndex.value = null;
	if (!el) return;
	el.style.removeProperty("--mx");
	el.style.removeProperty("--my");
}

const audiences = computed(
	() =>
		tm("audiences") as {
			title: string;
			description: string;
		}[],
);

const faqs = computed(
	() =>
		tm("faqs") as {
			question: string;
			answer: string;
		}[],
);

const socials = [
	{
		label: "X",
		icon: footerIcon1,
		href: "https://x.com/Turingbitchain_",
	},
	{
		label: "Telegram",
		icon: footerIcon2,
		href: "https://t.me/turingbitchain_official",
	},
	{
		label: "Medium",
		icon: footerIcon3,
		href: "https://medium.com/@tbc.node",
	},
	{
		label: "GitHub",
		icon: footerIcon4,
		href: "https://github.com/TuringBitChain/LearningMaterials",
	},
];
</script>

<style scoped>
.bitbus-page {
	--color-night-deep: #040814;
	--color-night-mid: #0a1628;
	--color-night-soft: #0f2342;
	min-height: 100vh;
	overflow: hidden;
	background: linear-gradient(
		180deg,
		var(--color-night-deep) 0%,
		var(--color-night-mid) 42%,
		var(--color-night-soft) 100%
	);
	color: #fff;
	font-family:
		"Montserrat Alternates",
		"Arial Rounded MT Bold",
		Inter,
		system-ui,
		sans-serif;
	letter-spacing: 0;
}

.hero-section {
	position: relative;
	min-height: 1920px;
	padding: 48px clamp(20px, 8vw, 180px) 150px;
	background: transparent;
}

.stars {
	position: absolute;
	top: 0;
	right: 0;
	left: 0;
	z-index: 0;
	height: 100svh;
	min-height: 720px;
	overflow: hidden;
}

.site-header {
	position: relative;
	z-index: 2;
	display: grid;
	grid-template-columns: 1fr auto 1fr;
	align-items: center;
	gap: 28px;
	width: min(100%, 1540px);
	margin: 0 auto;
}

.brand,
.footer-brand {
	display: inline-flex;
	align-items: center;
	gap: 18px;
	color: #fff;
	font-size: 24px;
	font-style: italic;
	font-weight: 900;
	text-decoration: none;
}

.header-logo {
	display: block;
	height: 60px;
	width: auto;
}

.brand-mark {
	display: grid;
	position: relative;
	grid-template-columns: 22px 22px;
	grid-template-rows: 18px 18px;
	width: 50px;
	height: 40px;
	gap: 4px;
}

.brand-mark span {
	display: block;
	background: currentColor;
}

.brand-mark span:first-child {
	grid-column: 1 / 2;
	grid-row: 1 / 2;
	border-radius: 0 10px 10px 0;
}

.brand-mark span:nth-child(2) {
	grid-column: 1 / 2;
	grid-row: 2 / 3;
	border-radius: 10px 0 0 10px;
}

.brand-mark span:nth-child(3) {
	grid-column: 2 / 3;
	grid-row: 2 / 3;
	border-radius: 0 10px 10px 0;
}

.desktop-nav {
	display: flex;
	align-items: center;
	gap: clamp(24px, 4vw, 62px);
	font-size: clamp(14px, 1.35vw, 18px);
	font-weight: 600;
}

.desktop-nav a,
.support-links a {
	color: inherit;
	text-decoration: none;
}

.header-actions {
	justify-self: end;
	display: flex;
	align-items: center;
	gap: clamp(10px, 1.8vw, 22px);
}

.mobile-header-menu {
	position: relative;
	display: none;
	justify-self: end;
}

.mobile-menu-trigger {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 40px;
	height: 40px;
	padding: 0;
	border: 0;
	border-radius: 999px;
	background: transparent;
	color: #fff;
	font: inherit;
	font-weight: 700;
	cursor: pointer;
}

.mobile-menu-lines,
.mobile-menu-lines::before,
.mobile-menu-lines::after {
	display: block;
	width: 18px;
	height: 2px;
	border-radius: 999px;
	background: currentColor;
	content: "";
}

.mobile-menu-lines {
	position: relative;
}

.mobile-menu-lines::before,
.mobile-menu-lines::after {
	position: absolute;
	left: 0;
}

.mobile-menu-lines::before {
	top: -6px;
}

.mobile-menu-lines::after {
	top: 6px;
}

.mobile-menu-panel {
	position: absolute;
	top: calc(100% + 10px);
	right: 0;
	z-index: 20;
	display: grid;
	width: min(218px, calc(100vw - 32px));
	padding: 0;
	border: 0;
	border-radius: 8px;
	background: rgba(74, 74, 74, 0.98);
	backdrop-filter: blur(12px);
	box-shadow: 0 16px 36px rgba(0, 0, 0, 0.38);
}

.mobile-menu-panel::before {
	position: absolute;
	top: -8px;
	right: 18px;
	width: 18px;
	height: 18px;
	border-radius: 3px 0 0 0;
	background: inherit;
	content: "";
	transform: rotate(45deg);
}

.mobile-menu-panel > a:not(.pill-button),
.mobile-menu-text-button,
.mobile-menu-lang {
	position: relative;
	display: flex;
	align-items: center;
	min-height: 48px;
	padding: 0 16px 0 40px;
	border: 0;
	background: transparent;
	color: #fff;
	font: inherit;
	font-size: 14px;
	font-weight: 700;
	text-decoration: none;
	text-align: left;
	cursor: pointer;
}

.mobile-menu-panel > a:not(.pill-button)::before,
.mobile-menu-text-button::before,
.mobile-menu-lang::before {
	position: absolute;
	left: 18px;
	width: 5px;
	height: 5px;
	border-radius: 50%;
	background: rgba(255, 255, 255, 0.92);
	content: "";
}

.mobile-menu-panel > a:not(.pill-button)::after,
.mobile-menu-text-button::after,
.mobile-menu-lang::after {
	position: absolute;
	right: 16px;
	bottom: 0;
	left: 40px;
	height: 1px;
	background: linear-gradient(
		90deg,
		rgba(255, 255, 255, 0.16) 0%,
		rgba(255, 255, 255, 0.1) 72%,
		rgba(255, 255, 255, 0) 100%
	);
	content: "";
}

.mobile-menu-panel > :last-child::after {
	display: none;
}

.mobile-menu-panel > a:not(.pill-button):hover,
.mobile-menu-text-button:hover {
	color: rgba(255, 255, 255, 0.78);
}

.pill-button,
.outline-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-height: clamp(42px, 3.8vw, 54px);
	padding: 0 clamp(14px, 2vw, 30px);
	border-radius: 999px;
	font: inherit;
	font-size: clamp(14px, 1.35vw, 18px);
	font-weight: 700;
	text-decoration: none;
	white-space: nowrap;
	cursor: pointer;
}

.pill-button.ghost,
.outline-button {
	border: 1.5px solid rgba(255, 255, 255, 0.9);
	background: transparent;
	color: #fff;
}

.pill-button.light {
	border: 0;
	background: #fff;
	color: #000;
}

.connect-button {
	gap: 12px;
}

.link-icon {
	position: relative;
	width: 18px;
	height: 18px;
	border: 3px solid currentColor;
	border-radius: 8px;
	transform: rotate(-38deg);
}

.link-icon::after {
	position: absolute;
	inset: 4px -8px auto auto;
	width: 18px;
	height: 18px;
	border: 3px solid currentColor;
	border-radius: 8px;
	content: "";
}

.hero-copy {
	position: relative;
	z-index: 1;
	width: min(1030px, 100%);
	margin: 324px auto 0;
	text-align: center;
}

.hero-copy h1 {
	display: block;
	width: min(1030px, 100%);
	margin: 0 auto;
	min-height: 116px;
	font-size: 48px;
	font-style: italic;
	font-weight: 900;
	line-height: 1.12;
	text-align: center;
}

.hero-title-line {
	display: block;
	width: 100%;
}

.hero-title-line-1 {
	white-space: normal;
}

.hero-copy p {
	width: min(880px, 100%);
	margin: 34px auto 0;
	color: rgba(255, 255, 255, 0.92);
	font-size: 16px;
	font-weight: 600;
	line-height: 1.45;
}

.hero-buttons {
	display: flex;
	justify-content: center;
	gap: 28px;
	margin-top: 42px;
}

.outline-button {
	min-width: 170px;
}

.hero-buttons .outline-button {
	font-size: 14px;
}

.intro-panel {
	position: relative;
	z-index: 1;
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 48px;
	width: min(1400px, 100%);
	min-height: 250px;
	margin: 310px auto 0;
	padding: 56px clamp(34px, 5vw, 72px);
	border-radius: 40px;
	/* 设计稿：该图案只在此处使用一次 */
	background-image: url("../assets/背景@2x.png");
	background-repeat: no-repeat;
	background-position: right center;
	background-size: cover;
	box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
}

.intro-panel p {
	margin: 0;
	color: rgba(255, 255, 255, 0.86);
	background: linear-gradient(
		110deg,
		rgba(255, 255, 255, 0.7) 0%,
		rgba(255, 255, 255, 0.86) 32%,
		#ffffff 48%,
		rgba(255, 255, 255, 0.86) 64%,
		rgba(255, 255, 255, 0.7) 100%
	);
	background-size: 220% auto;
	background-position: 160% center;
	-webkit-background-clip: text;
	background-clip: text;
	font-size: 28px;
	font-style: italic;
	font-weight: 900;
	-webkit-text-fill-color: transparent;
	line-height: 1.65;
	animation: intro-text-shine 2.6s linear infinite;
}

.intro-panel p:nth-child(2) {
	animation-delay: 0.25s;
}

@keyframes intro-text-shine {
	to {
		background-position: -60% center;
	}
}

.selling-section {
	position: relative;
	z-index: 1;
	width: min(1400px, 100%);
	margin: 170px auto 0;
}

.section-title {
	display: flex;
	align-items: center;
	justify-content: center;
	gap: clamp(8px, 1.6vw, 22px);
	margin: 0 auto;
	font-size: 40px;
	font-style: italic;
	font-weight: 900;
	line-height: 1.15;
	text-align: center;
}

.section-title-light {
	--title-beam-color: 255, 255, 255;
	color: #fff;
}

.section-title-dark {
	--title-beam-color: 0, 0, 0;
	color: #000;
}

.section-title :deep(.title-text) {
	display: inline-block;
}

.section-title :deep(.title-beam) {
	position: relative;
	display: inline-block;
	flex: 0 0 auto;
	width: clamp(54px, 5.8vw, 98px);
	height: clamp(28px, 3vw, 42px);
	opacity: 0.98;
}

.section-title :deep(.title-beam)::before,
.section-title :deep(.title-beam)::after {
	position: absolute;
	top: 50%;
	content: "";
	transform: translateY(-50%);
}

.section-title :deep(.title-beam)::before {
	right: 0;
	z-index: 2;
	width: clamp(18px, 1.5vw, 25px);
	height: clamp(31px, 3vw, 48px);
	border-radius: 9px;
	background: rgb(var(--title-beam-color));
	box-shadow:
		0 0 16px rgba(var(--title-beam-color), 0.95),
		0 0 34px rgba(var(--title-beam-color), 0.52);
	animation: title-beam-dot 1.55s linear infinite;
}

.section-title :deep(.title-beam)::after {
	right: 0;
	width: 100%;
	height: clamp(24px, 2vw, 34px);
	background: linear-gradient(
		90deg,
		rgba(var(--title-beam-color), 0.58) 0%,
		rgba(var(--title-beam-color), 0.24) 46%,
		rgba(var(--title-beam-color), 0) 100%
	);
	clip-path: polygon(0 0, 100% 25%, 100% 75%, 0 100%);
	transform-origin: 100% 50%;
	animation: title-beam-tail 1.55s linear infinite;
}

.section-title :deep(.title-beam-right) {
	transform: scaleX(-1);
}

@keyframes title-beam-dot {
	0% {
		opacity: 0;
		transform: translateY(-50%) translateX(0);
	}

	8% {
		opacity: 1;
	}

	92% {
		opacity: 1;
		transform: translateY(-50%) translateX(calc(-100% - clamp(30px, 4vw, 72px)));
	}

	100% {
		opacity: 0;
		transform: translateY(-50%) translateX(calc(-100% - clamp(30px, 4vw, 72px)));
	}
}

@keyframes title-beam-tail {
	0% {
		opacity: 0;
		transform: translateY(-50%) scaleX(0.04);
	}

	8% {
		opacity: 0.28;
		transform: translateY(-50%) scaleX(0.08);
	}

	92% {
		opacity: 0.95;
		transform: translateY(-50%) scaleX(1);
	}

	100% {
		opacity: 0;
		transform: translateY(-50%) scaleX(1);
	}
}
.selling-grid {
	display: grid;
	grid-template-columns: repeat(6, 1fr);
	gap: 34px;
	margin-top: 100px;
}

.selling-card {
	position: relative;
	display: flex;
	align-items: center;
	min-height: 128px;
	border-radius: 36px;
	background: rgba(7, 8, 12, 0.76);
	background-image: none;
	background-repeat: no-repeat;
	background-position: center;
	background-size: cover;
	backdrop-filter: blur(8px);
	border: 1px solid transparent;
	box-shadow:
		0 18px 46px rgba(0, 0, 0, 0.35),
		inset 0 -34px 52px rgba(255, 255, 255, 0.03);
	color: rgba(255, 255, 255, 0.5);
	/* Body copy in this block (excludes section title): 28px */
	font-size: 28px;
	font-style: normal;
	font-weight: 400;
	line-height: 1.45;
	overflow: hidden;
	transition:
		transform 160ms ease,
		box-shadow 160ms ease,
		border-color 160ms ease,
		color 160ms ease,
		background 160ms ease;
}

.selling-card::before,
.selling-card::after {
	position: absolute;
	inset: 0;
	border-radius: inherit;
	content: "";
	pointer-events: none;
	opacity: 0;
	transition: opacity 180ms ease;
}

.selling-card::before {
	z-index: 1;
	padding: 2px;
	background: conic-gradient(
		from var(--selling-border-angle),
		transparent 0deg,
		transparent 226deg,
		rgba(255, 255, 255, 0.1) 252deg,
		rgba(255, 255, 255, 0.98) 284deg,
		rgba(255, 255, 255, 0.24) 314deg,
		transparent 346deg,
		transparent 360deg
	);
	-webkit-mask:
		linear-gradient(#000 0 0) content-box,
		linear-gradient(#000 0 0);
	-webkit-mask-composite: xor;
	mask-composite: exclude;
	filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.55));
	animation: selling-border-loop 2.8s linear infinite;
}

.selling-card::after {
	z-index: 0;
	background:
		radial-gradient(
			circle at var(--mx, 24%) var(--my, 20%),
			rgba(255, 255, 255, 0.2),
			rgba(255, 255, 255, 0.06) 9%,
			transparent 22%
		),
		radial-gradient(
			circle at 78% 92%,
			rgba(255, 255, 255, 0.1),
			transparent 24%
		);
}

.selling-content {
	position: relative;
	z-index: 2;
	width: 100%;
	padding: 34px 48px;
}

.selling-card-1 {
	grid-column: span 3;
}

.selling-text {
	display: inline-block;
	font-size: 28px;
	transition:
		color 180ms ease,
		text-shadow 180ms ease;
}

.selling-card.is-hovered {
	transform: translateY(-2px);
	background-image: url("../assets/选中背景@2x.png");
	background-repeat: no-repeat;
	background-position: center;
	background-size: cover;
	border-color: rgba(255, 255, 255, 0.32);
	box-shadow:
		0 24px 56px rgba(0, 0, 0, 0.42),
		inset 0 -44px 70px rgba(255, 255, 255, 0.06);
}

.selling-card.is-hovered::before,
.selling-card.is-hovered::after,
.selling-card:hover::before,
.selling-card:hover::after {
	opacity: 1;
}

.selling-card.is-hovered .selling-text,
.selling-card:hover .selling-text {
	color: rgba(255, 255, 255, 0.94);
	text-shadow:
		0 0 16px rgba(255, 255, 255, 0.25),
		0 0 38px rgba(255, 255, 255, 0.12);
}

@property --selling-border-angle {
	syntax: "<angle>";
	inherits: false;
	initial-value: 0deg;
}

@keyframes selling-border-loop {
	to {
		--selling-border-angle: 360deg;
	}
}

.selling-card-2 {
	grid-column: span 3;
}

.selling-card-3,
.selling-card-4,
.selling-card-5 {
	grid-column: span 2;
	justify-content: center;
	text-align: center;
}

.users-section {
	position: relative;
	overflow: hidden;
	padding: 100px clamp(20px, 8vw, 180px) 440px;
	border-radius: 140px 140px 0 0;
	background: #fff;
	color: #000;
}

.audience-grid {
	position: relative;
	z-index: 1;
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 52px;
	width: min(1700px, 100%);
	margin: 118px auto 0;
	align-items: center;
	justify-items: center;
}

.audience-card {
	--audience-y: 0px;
	--audience-rotate: -9deg;
	--audience-scale: 1;
	--audience-inner-gap: 30px;
	--audience-padding-y: 38px;
	--audience-padding-x: 34px;
	position: relative;
	z-index: 1;
	display: flex;
	box-sizing: border-box;
	width: min(100%, 431px);
	height: clamp(254px, 16.6vw, 282px);
	min-height: 0;
	aspect-ratio: 431 / 254;
	flex-direction: column;
	justify-content: flex-start;
	gap: var(--audience-inner-gap);
	padding: var(--audience-padding-y) var(--audience-padding-x);
	border-radius: 30px;
	background: #0b0f18;
	border: 1px solid rgba(0, 0, 0, 0.08);
	box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
	color: #fff;
	text-align: center;
	overflow: hidden;
	transform: translateY(var(--audience-y)) rotate(var(--audience-rotate))
		scale(var(--audience-scale));
	transition:
		transform 180ms ease,
		box-shadow 180ms ease;
	will-change: transform;
}

.audience-card:nth-child(2) {
	--audience-y: -44px;
	--audience-rotate: -3deg;
}

.audience-card:nth-child(3) {
	--audience-y: -42px;
	--audience-rotate: 4deg;
}

.audience-card:nth-child(4) {
	--audience-y: 0px;
	--audience-rotate: 9deg;
}

.audience-card:hover {
	--audience-scale: 1.1;
	z-index: 3;
	box-shadow: 0 30px 68px rgba(0, 0, 0, 0.26);
}

.audience-card h3 {
	margin: 0;
	display: flex;
	width: 100%;
	align-items: flex-start;
	justify-content: center;
	padding-top: 6px;
	color: rgba(255, 255, 255, 0.96);
	font-size: 28px;
	font-style: italic;
	font-weight: 500;
	line-height: 1.2;
	text-align: center;
	text-shadow:
		0 0 16px rgba(255, 255, 255, 0.2),
		0 0 34px rgba(255, 255, 255, 0.1);
	transition:
		color 180ms ease,
		text-shadow 180ms ease;
}

.audience-card p {
	margin: 0;
	width: 100%;
	padding: 0;
	box-sizing: border-box;
	color: rgba(255, 255, 255, 0.34);
	font-size: 20px;
	line-height: 1.36;
	transition: color 180ms ease;
}

.audience-card:hover h3 {
	color: rgba(255, 255, 255, 0.96);
	text-shadow:
		0 0 16px rgba(255, 255, 255, 0.2),
		0 0 34px rgba(255, 255, 255, 0.1);
}

.audience-card:hover p {
	color: rgba(255, 255, 255, 0.6);
}

.audience-orbit {
	position: absolute;
	right: 0;
	left: 0;
	top: 585px;
	z-index: 0;
	width: 100%;
	height: 230px;
	overflow: visible;
}

.audience-orbit path {
	fill: none;
	stroke-linecap: round;
	vector-effect: non-scaling-stroke;
}

.audience-orbit .orbit-line {
	stroke: url("#audience-orbit-gradient");
	stroke-width: 1.6;
}

.audience-orbit .orbit-weight {
	stroke: url("#audience-orbit-weight");
	stroke-width: 4.2;
}

@media (min-width: 721px) and (max-width: 1500px) {
	.users-section {
		padding-right: clamp(20px, 5vw, 76px);
		padding-left: clamp(20px, 5vw, 76px);
	}

	.audience-grid {
		gap: clamp(18px, 2.5vw, 34px);
	}

	.audience-card {
		--audience-inner-gap: clamp(8px, 1.1vw, 16px);
		--audience-padding-y: clamp(26px, 2.1vw, 34px);
		--audience-padding-x: clamp(14px, 1.8vw, 26px);
		width: 100%;
		height: clamp(254px, 18vw, 282px);
		aspect-ratio: 431 / 254;
	}

	.audience-card h3 {
		padding-top: clamp(0px, 0.35vw, 4px);
		white-space: nowrap;
	}

	.audience-card p {
		max-width: none;
		line-height: 1.28;
		text-wrap: balance;
	}
}

.faq-section {
	padding: 267px clamp(20px, 8vw, 180px) 130px;
	background: #fff;
	color: #000;
}

.faq-list {
	width: min(1400px, 100%);
	margin: 92px auto 0;
}

.faq-item + .faq-item {
	margin-top: 78px;
}

.question-row,
.answer-row {
	display: grid;
	grid-template-columns: 226px 1fr;
	align-items: center;
	column-gap: 0;
	border-radius: 32px;
}

.question-row {
	width: calc(100% - 100px);
	max-width: 1300px;
	margin: 0 100px 0 0;
	padding: 46px 52px;
	background: #f5f5f5;
}

.answer-row {
	width: calc(100% - 100px);
	max-width: 1300px;
	margin: 46px 0 0 100px;
	padding: 46px 52px;
	background: #0c182e;
	color: #fff;
}

.question-row strong,
.answer-row strong {
	font-size: 24px;
	font-style: italic;
	font-weight: 900;
}

.qa-label {
	display: inline-flex;
	align-items: center;
	gap: 18px;
}

.question-row p,
.answer-row p {
	margin: 0;
	font-size: 24px;
	line-height: 1.3;
	text-align: center;
	text-wrap: pretty;
	justify-self: stretch;
	width: 100%;
	max-width: 100%;
	box-sizing: border-box;
}

.answer-row p {
	color: rgba(255, 255, 255, 0.5);
	line-height: 1.35;
}

/* CJK: slightly looser line-breaking helps avoid a lone punctuation/chunk on the last line */
.question-row p:lang(zh),
.answer-row p:lang(zh),
.question-row p:lang(zh-CN),
.answer-row p:lang(zh-CN) {
	line-break: loose;
	word-break: normal;
}

.answer-row :deep(em) {
	color: #fff;
	font-style: italic;
	font-weight: 900;
}

.label-chip {
	display: inline-block;
	width: 20px;
	height: 26px;
	border-radius: 8px;
}

.label-chip.dark {
	background: #0c182e;
	box-shadow: 0 0 18px rgba(8, 20, 45, 0.65);
}

.label-chip.light {
	background: #fff;
	box-shadow: 0 0 20px rgba(255, 255, 255, 0.95);
}

.site-footer {
	padding: 120px 24px 150px;
	background: linear-gradient(
		180deg,
		#0c1a32 0%,
		var(--color-night-deep) 55%,
		#020510 100%
	);
	color: #fff;
	text-align: center;
}

.footer-brand {
	width: min(1300px, 100%);
	margin-inline: auto;
	justify-content: center;
	font-size: 36px;
}

.footer-logo {
	width: 210px;
	height: 100px;
	display: block;
	object-fit: contain;
}

.site-footer > p {
	width: min(1300px, 100%);
	margin: 58px auto 0;
	color: rgba(255, 255, 255, 0.86);
	font-size: 20px;
}

.footer-links {
	display: grid;
	width: fit-content;
	max-width: 100%;
	grid-template-columns: max-content max-content;
	align-items: start;
	column-gap: 249px;
	row-gap: 0;
	margin: 96px auto 0;
	text-align: left;
}

.footer-links > div {
	display: flex;
	flex-direction: column;
	align-items: flex-start;
}

.footer-links h2 {
	margin: 0 0 30px;
	font-size: 20px;
	font-weight: 500;
	line-height: 1.2;
}

.social-list,
.support-links {
	display: flex;
	align-items: center;
	gap: 30px;
	min-height: 30px;
}

.social-list a {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 30px;
	height: 30px;
	text-decoration: none;
}

.social-list img {
	display: block;
	width: 30px;
	height: 30px;
}

.support-links a {
	color: rgba(255, 255, 255, 0.45);
	font-size: 20px;
}

@media (max-width: 720px) {
	.hero-section {
		min-height: auto;
		padding: clamp(22px, 6.5vw, 28px) clamp(16px, 4.8vw, 20px)
			clamp(88px, 22vw, 150px);
	}

	.brand,
	.footer-brand {
		font-size: 22px;
	}

	.header-actions,
	.hero-buttons {
		width: 100%;
	}

	.pill-button,
	.outline-button {
		width: 100%;
		min-height: 40px;
		padding: 0 14px;
		font-size: 13px;
	}

	.hero-buttons,
	.header-actions,
	.desktop-nav {
		gap: clamp(9px, 2.8vw, 12px);
	}

	.site-header {
		grid-template-columns: auto 1fr;
		gap: clamp(14px, 4.2vw, 18px);
	}

	.brand {
		min-width: 0;
	}

	.header-logo {
		height: clamp(42px, 12.6vw, 54px);
	}

	.desktop-nav {
		display: none;
	}

	.header-actions {
		display: none;
	}

	.mobile-header-menu {
		display: block;
	}

	.mobile-menu-panel :deep(.lang-switcher),
	.mobile-menu-panel :deep(.lang-trigger) {
		width: 100%;
	}

	.mobile-menu-panel :deep(.lang-trigger) {
		justify-content: flex-start;
		min-height: 48px;
		padding: 0;
		border: 0;
		background: transparent;
		color: #fff;
		font-size: 14px;
		text-align: left;
	}

	.mobile-menu-panel :deep(.lang-trigger:hover) {
		background: transparent;
		color: rgba(255, 255, 255, 0.78);
	}

	.mobile-menu-panel :deep(.lang-menu) {
		position: static;
		margin-top: 8px;
		border-color: rgba(255, 255, 255, 0.1);
		background: rgba(74, 74, 74, 0.98);
		box-shadow: none;
	}

	.mobile-menu-panel :deep(.lang-option) {
		color: #fff;
	}

	.mobile-menu-panel :deep(.lang-option:hover),
	.mobile-menu-panel :deep(.lang-option:focus-visible) {
		background: rgba(255, 255, 255, 0.08);
	}

	.hero-copy {
		margin-top: clamp(86px, 25.6vw, 110px);
	}

	.hero-copy h1 {
		font-size: clamp(31px, 9.3vw, 40px);
		min-height: 0;
	}

	.hero-title-line-1 {
		white-space: normal;
	}

	.hero-copy p {
		font-size: clamp(13px, 3.7vw, 16px);
	}

	.hero-buttons {
		display: grid;
		grid-template-columns: repeat(2, max-content);
		justify-content: center;
	}

	.hero-buttons .outline-button {
		width: auto;
		min-width: clamp(132px, 39.5vw, 170px);
		min-height: clamp(42px, 12.6vw, 54px);
		padding: 0 clamp(23px, 7vw, 30px);
		font-size: clamp(11px, 3.25vw, 14px);
	}

	.intro-panel {
		flex-direction: row;
		align-items: center;
		margin-top: clamp(102px, 30.2vw, 130px);
		min-height: clamp(156px, 45vw, 194px);
		padding: clamp(27px, 7.9vw, 34px) clamp(23px, 7vw, 30px);
		border-radius: clamp(22px, 6.5vw, 28px);
		background-image: url("../assets/背景@2x.png");
		background-position: right center;
		background-size: auto 68%;
	}

	.intro-panel > div {
		max-width: calc(100% - clamp(118px, 32vw, 138px));
	}

	.intro-panel p {
		font-size: clamp(16px, 4.9vw, 21px);
		line-height: 1.42;
	}

	.selling-section {
		margin-top: clamp(86px, 25.6vw, 110px);
	}

	.section-title {
		gap: clamp(6px, 2vw, 9px);
		font-size: clamp(24px, 7vw, 30px);
	}

	.section-title :deep(.title-beam) {
		width: clamp(30px, 8vw, 36px);
		height: clamp(18px, 5vw, 22px);
		transform: none;
	}

	.section-title :deep(.title-beam-right) {
		transform: none;
	}

	.section-title :deep(.title-beam)::before {
		animation: none;
		opacity: 0.96;
		left: 0;
		right: auto;
		width: clamp(13px, 3.6vw, 16px);
		height: clamp(25px, 6.8vw, 30px);
		border-radius: 8px;
		transform: translateY(-50%);
	}

	.section-title :deep(.title-beam)::after {
		animation: none;
		left: clamp(8px, 2.2vw, 10px);
		right: auto;
		width: clamp(28px, 7.8vw, 34px);
		height: clamp(18px, 5vw, 22px);
		opacity: 0.78;
		clip-path: polygon(0 4%, 100% 38%, 100% 62%, 0 96%);
		transform: translateY(-50%) scaleX(1);
	}

	.section-title :deep(.title-beam-right)::before {
		left: auto;
		right: 0;
	}

	.section-title :deep(.title-beam-right)::after {
		left: auto;
		right: clamp(8px, 2.2vw, 10px);
		background: linear-gradient(
			270deg,
			rgba(var(--title-beam-color), 0.58) 0%,
			rgba(var(--title-beam-color), 0.24) 46%,
			rgba(var(--title-beam-color), 0) 100%
		);
		clip-path: polygon(0 38%, 100% 4%, 100% 96%, 0 62%);
		transform: translateY(-50%) scaleX(1);
	}

	.selling-grid,
	.audience-grid,
	.footer-links {
		grid-template-columns: 1fr;
	}

	.selling-grid,
	.audience-grid {
		gap: clamp(17px, 5.1vw, 22px);
		margin-top: clamp(44px, 13vw, 56px);
	}

	.selling-card {
		min-height: clamp(95px, 28.4vw, 122px);
		border-radius: clamp(19px, 5.6vw, 24px);
		font-size: clamp(19px, 5.6vw, 24px);
		line-height: 1.45;
		text-align: left;
		transform: none;
		background-image: none;
		border-color: transparent;
		box-shadow:
			0 18px 46px rgba(0, 0, 0, 0.35),
			inset 0 -34px 52px rgba(255, 255, 255, 0.03);
	}

	.selling-card::before,
	.selling-card::after,
	.selling-card:hover::before,
	.selling-card:hover::after,
	.selling-card.is-hovered::before,
	.selling-card.is-hovered::after {
		opacity: 0 !important;
		animation: none;
	}

	.selling-card:hover .selling-text,
	.selling-card.is-hovered .selling-text {
		color: rgba(255, 255, 255, 0.5);
		text-shadow: none;
	}

	.selling-content {
		padding: clamp(23px, 7vw, 30px);
	}

	.selling-text {
		font-size: clamp(19px, 5.6vw, 24px);
		line-height: 1.45;
	}

	.users-section {
		padding-top: clamp(59px, 17.7vw, 76px);
		padding-bottom: clamp(75px, 22.3vw, 96px);
		border-radius: clamp(56px, 16.7vw, 72px) clamp(56px, 16.7vw, 72px) 0 0;
	}

	.audience-card {
		aspect-ratio: auto;
		min-height: clamp(153px, 45.6vw, 196px);
		height: auto;
		--audience-padding-y: clamp(23px, 7vw, 30px);
		--audience-padding-x: clamp(23px, 7vw, 30px);
		--audience-inner-gap: clamp(11px, 3.3vw, 14px);
		--audience-y: 0px;
		--audience-rotate: 0deg;
		--audience-scale: 1;
		transform: none;
	}

	.audience-card:nth-child(2),
	.audience-card:nth-child(3),
	.audience-card:nth-child(4) {
		--audience-y: 0px;
		--audience-rotate: 0deg;
	}

	.audience-card h3 {
		min-height: 0;
		margin-bottom: 0;
		font-size: clamp(22px, 6.5vw, 28px);
	}

	.audience-card p {
		font-size: clamp(16px, 4.7vw, 20px);
		padding: 0 clamp(9px, 2.6vw, 11px) clamp(19px, 5.6vw, 24px)
			clamp(13px, 4vw, 17px);
	}

	.audience-orbit {
		display: none;
	}

	.faq-section {
		padding-top: clamp(61px, 18.1vw, 78px);
	}

	.faq-list {
		margin-top: clamp(48px, 14.4vw, 62px);
	}

	.faq-item + .faq-item {
		margin-top: clamp(33px, 9.8vw, 42px);
	}

	.question-row,
	.answer-row {
		grid-template-columns: auto 1fr;
		gap: clamp(9px, 2.8vw, 12px);
		border-radius: clamp(19px, 5.6vw, 24px);
	}

	.question-row p,
	.answer-row p {
		grid-column: 1 / -1;
		font-size: clamp(16px, 4.7vw, 20px);
		text-align: left;
	}

	.question-row strong,
	.answer-row strong {
		font-size: clamp(17px, 5.1vw, 22px);
	}

	.question-row {
		width: 100%;
		margin-right: 0;
		padding: clamp(22px, 6.5vw, 28px);
	}

	.answer-row {
		width: 100%;
		margin-left: 0;
		min-height: 0;
		padding: clamp(22px, 6.5vw, 28px);
	}

	.site-footer {
		padding-top: 80px;
	}

	.footer-links {
		width: min(360px, 100%);
		gap: 58px;
		margin-inline: auto;
		text-align: center;
	}

	.footer-links > div {
		align-items: center;
	}

	.social-list,
	.support-links {
		justify-content: center;
	}
}

@media (min-width: 721px) and (max-width: 980px) {
	.audience-card {
		aspect-ratio: 1 / 0.9;
		--audience-padding-y: 38px;
		--audience-padding-x: 18px;
		--audience-inner-gap: 10px;
		text-align: center;
	}

	.audience-card h3 {
		justify-content: center;
		padding-top: 0;
		margin-bottom: 0;
		font-size: 28px;
		text-align: center;
	}

	.audience-card p {
		font-size: 20px;
		line-height: 1.35;
		padding: 0 11px 24px;
	}
}

@media (min-width: 981px) and (max-width: 1200px) {
	.audience-card {
		text-align: center;
		--audience-padding-y: 38px;
		--audience-padding-x: 20px;
		--audience-inner-gap: 14px;
	}

	.audience-card h3 {
		justify-content: center;
		padding-top: 0;
		text-align: center;
	}

	.audience-card p {
		font-size: 20px;
		line-height: 1.35;
	}
}

@media (max-width: 520px) {
	.selling-grid,
	.audience-grid,
	.footer-links {
		grid-template-columns: 1fr;
	}

	.desktop-nav {
		grid-template-columns: 1fr;
		text-align: left;
	}
}

@media (max-width: 420px) {
	.hero-section {
		padding-inline: 16px;
	}

	.hero-copy {
		margin-top: clamp(180px, 43vw, 324px);
	}

	.hero-copy h1 {
		font-size: clamp(34px, 9.2vw, 48px);
		line-height: 1.08;
	}

	.hero-copy p {
		font-size: clamp(13px, 3.8vw, 16px);
	}

	.header-actions,
	.hero-buttons {
		grid-template-columns: 1fr;
	}

	.hero-buttons {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: clamp(8px, 2.6vw, 12px);
	}

	.hero-buttons .outline-button {
		min-width: 0;
		width: 100%;
		min-height: clamp(40px, 10.8vw, 54px);
		padding: 0 clamp(10px, 3vw, 18px);
		font-size: clamp(12px, 3.2vw, 14px);
	}

	.mobile-header-menu {
		justify-self: end;
	}

	.mobile-menu-trigger {
		width: 40px;
	}

	.mobile-menu-panel {
		right: 0;
		left: auto;
		width: min(218px, calc(100vw - 32px));
	}

	.users-section,
	.faq-section {
		padding-inline: 16px;
	}

	.intro-panel {
		min-height: 196px;
		background-position: right center;
		background-size: auto 64%;
	}

	.intro-panel > div {
		max-width: calc(100% - 112px);
	}

	.intro-panel p {
		font-size: clamp(16px, 5vw, 19px);
	}
}

@media (max-width: 360px) {
	.hero-copy h1 {
		font-size: clamp(30px, 8.6vw, 40px);
	}

	.hero-copy p {
		font-size: 12px;
	}

	.section-title {
		font-size: clamp(28px, 8.4vw, 34px);
	}

	.selling-card {
		font-size: clamp(16px, 4.8vw, 22px);
	}

	.selling-text {
		font-size: clamp(16px, 4.8vw, 22px);
	}

	.audience-card h3 {
		font-size: clamp(22px, 6.2vw, 28px);
	}

	.audience-card p {
		font-size: clamp(16px, 4.6vw, 20px);
	}
}

@media (max-width: 375px) {
	.hero-copy {
		margin-top: 96px;
	}

	.hero-copy h1 {
		font-size: 30px;
		line-height: 1.05;
	}

	.hero-copy p {
		font-size: 13px;
		line-height: 1.35;
	}

	.hero-buttons .outline-button {
		min-height: 54px;
		padding: 0 18px;
		font-size: 13px;
	}

	.intro-panel {
		margin-top: 96px;
		min-height: 170px;
		padding: 20px 18px;
		border-radius: 22px;
		background-size: auto 58%;
	}

	.intro-panel > div {
		max-width: calc(100% - 98px);
	}

	.intro-panel p {
		font-size: 14px;
		line-height: 1.28;
	}

	.section-title {
		gap: 8px;
		font-size: 24px;
	}

	.section-title :deep(.title-beam) {
		width: 24px;
		height: 18px;
	}

	.selling-section {
		margin-top: 72px;
	}

	.selling-grid {
		margin-top: 34px;
		gap: 12px;
	}

	.selling-card {
		min-height: 92px;
		border-radius: 18px;
	}

	.selling-content {
		padding: 16px 18px;
	}

	.selling-text {
		font-size: 16px;
		line-height: 1.35;
	}
}

@media (orientation: portrait) and (max-width: 1100px) {
	.audience-orbit {
		display: none;
	}
}
</style>
