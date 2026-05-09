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
					<a class="outline-button" href="#trade">{{ t("hero.watchTrade") }}</a>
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
						<span class="label-chip dark" aria-hidden="true"></span>
						<strong>{{ t("faq.questionLabel") }}</strong>
						<p>{{ item.question }}</p>
					</div>
					<div class="answer-row">
						<span class="label-chip light" aria-hidden="true"></span>
						<strong>{{ t("faq.answerLabel") }}</strong>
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
import { computed, defineComponent, h, ref } from "vue";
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

function onSellingEnter(index: number, e: MouseEvent) {
	hoveredSellingIndex.value = index;
	onSellingMove(e);
}

function onSellingMove(e: MouseEvent) {
	const el = e.currentTarget as HTMLElement | null;
	if (!el) return;
	const rect = el.getBoundingClientRect();
	const x = ((e.clientX - rect.left) / rect.width) * 100;
	const y = ((e.clientY - rect.top) / rect.height) * 100;
	el.style.setProperty("--mx", `${x}%`);
	el.style.setProperty("--my", `${y}%`);
}

function onSellingLeave(e: MouseEvent) {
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
	font-size: 18px;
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
	gap: 22px;
}

.pill-button,
.outline-button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	min-height: 54px;
	padding: 0 30px;
	border-radius: 999px;
	font: inherit;
	font-size: 18px;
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
	margin: 290px auto 0;
	text-align: center;
}

.hero-copy h1 {
	margin: 0;
	max-width: 1030px;
	min-height: 116px;
	font-size: clamp(44px, 4.9vw, 70px);
	font-style: italic;
	font-weight: 900;
	line-height: 1.12;
}

.hero-title-line {
	display: block;
}

.hero-title-line-1 {
	white-space: nowrap;
}

.hero-copy p {
	width: min(880px, 100%);
	margin: 34px auto 0;
	color: rgba(255, 255, 255, 0.92);
	font-size: clamp(16px, 1.45vw, 22px);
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
	font-size: clamp(28px, 3.1vw, 44px);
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
	font-size: clamp(34px, 4vw, 54px);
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
}

.audience-card {
	--audience-y: 0px;
	--audience-rotate: -9deg;
	--audience-scale: 1;
	position: relative;
	z-index: 1;
	display: flex;
	box-sizing: border-box;
	width: 100%;
	height: clamp(224px, 15vw, 274px);
	flex-direction: column;
	justify-content: center;
	padding: 34px 34px;
	border-radius: 30px;
	background: #0b0f18;
	border: 1px solid rgba(0, 0, 0, 0.08);
	box-shadow: 0 20px 40px rgba(0, 0, 0, 0.18);
	color: #fff;
	text-align: center;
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
	margin: 0 0 28px;
	color: rgba(255, 255, 255, 0.4);
	font-size: clamp(25px, 2.2vw, 34px);
	font-style: italic;
	font-weight: 500;
	transition:
		color 180ms ease,
		text-shadow 180ms ease;
}

.audience-card p {
	margin: 0;
	color: rgba(255, 255, 255, 0.34);
	font-size: clamp(18px, 1.45vw, 24px);
	line-height: 1.42;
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
	top: clamp(460px, 33vw, 585px);
	z-index: 0;
	width: 100%;
	height: clamp(150px, 12vw, 230px);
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

.faq-section {
	padding: 120px clamp(20px, 8vw, 180px) 130px;
	background: #fff;
	color: #000;
}

.faq-list {
	width: min(1300px, 100%);
	margin: 92px auto 0;
}

.faq-item + .faq-item {
	margin-top: 78px;
}

.question-row,
.answer-row {
	display: grid;
	grid-template-columns: auto 226px 1fr;
	align-items: center;
	gap: 18px;
	border-radius: 32px;
}

.question-row {
	width: calc(100% - 120px);
	margin-right: 120px;
	padding: 46px 52px;
	background: #f5f5f5;
}

.answer-row {
	width: calc(100% - 120px);
	margin: 46px 0 0 120px;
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
	justify-content: center;
	font-size: 36px;
}

.footer-logo {
	width: min(380px, 90vw);
	height: auto;
	display: block;
}

.site-footer > p {
	margin: 58px auto 0;
	color: rgba(255, 255, 255, 0.86);
	font-size: clamp(20px, 2vw, 28px);
}

.footer-links {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 360px));
	justify-content: center;
	gap: 90px;
	margin-top: 96px;
	text-align: left;
}

.footer-links h2 {
	margin: 0 0 38px;
	font-size: 24px;
	font-weight: 500;
}

.social-list,
.support-links {
	display: flex;
	align-items: center;
	gap: 30px;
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
	font-size: 22px;
}

@media (max-width: 1100px) {
	.hero-section {
		min-height: auto;
		padding-bottom: 96px;
	}

	.site-header {
		grid-template-columns: 1fr;
	}

	.desktop-nav,
	.header-actions {
		justify-self: start;
		flex-wrap: wrap;
	}

	.hero-copy {
		margin-top: 170px;
	}

	.intro-panel {
		margin-top: 190px;
	}

	.selling-grid,
	.audience-grid {
		grid-template-columns: 1fr 1fr;
	}

	.selling-card,
	.selling-card-1,
	.selling-card-2,
	.selling-card-3,
	.selling-card-4,
	.selling-card-5 {
		grid-column: auto;
	}

	.audience-card,
	.audience-card:nth-child(2),
	.audience-card:nth-child(3),
	.audience-card:nth-child(4) {
		--audience-y: 0px;
		--audience-rotate: 0deg;
	}

	.answer-row {
		width: 100%;
	}
}

@media (max-width: 720px) {
	.hero-section {
		padding-top: 28px;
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
		min-height: 46px;
		padding: 0 20px;
		font-size: 15px;
	}

	.hero-buttons,
	.header-actions,
	.desktop-nav {
		gap: 12px;
	}

	.hero-copy {
		margin-top: 110px;
	}

	.hero-copy h1 {
		font-size: 40px;
	}

	.hero-title-line-1 {
		white-space: normal;
	}

	.hero-copy p {
		font-size: 16px;
	}

	.intro-panel {
		flex-direction: column;
		align-items: flex-start;
		margin-top: 130px;
		border-radius: 28px;
	}

	.intro-panel p {
		font-size: 27px;
		line-height: 1.45;
	}

	.selling-section {
		margin-top: 110px;
	}

	.section-title {
		gap: 12px;
		font-size: 32px;
	}

	.section-title :deep(.title-beam) {
		width: 34px;
		height: 24px;
	}

	.selling-grid,
	.audience-grid,
	.footer-links {
		grid-template-columns: 1fr;
	}

	.selling-grid,
	.audience-grid {
		gap: 20px;
		margin-top: 56px;
	}

	.selling-card {
		min-height: 112px;
		padding: 28px;
		border-radius: 24px;
		font-size: 28px;
		line-height: 1.45;
		text-align: left;
	}

	.users-section {
		padding-top: 76px;
		padding-bottom: 200px;
		border-radius: 72px 72px 0 0;
	}

	.audience-card {
		height: 210px;
		padding: 30px;
	}

	.audience-orbit {
		top: auto;
		bottom: 60px;
		height: 170px;
	}

	.faq-section {
		padding-top: 78px;
	}

	.faq-list {
		margin-top: 62px;
	}

	.faq-item + .faq-item {
		margin-top: 42px;
	}

	.question-row,
	.answer-row {
		grid-template-columns: auto 1fr;
		gap: 12px;
		border-radius: 24px;
	}

	.question-row p,
	.answer-row p {
		grid-column: 1 / -1;
		font-size: 24px;
		text-align: left;
	}

	.question-row {
		width: 100%;
		margin-right: 0;
		padding: 28px;
	}

	.answer-row {
		width: 100%;
		margin-left: 0;
		min-height: 0;
		padding: 28px;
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

	.social-list,
	.support-links {
		justify-content: center;
	}
}
</style>
