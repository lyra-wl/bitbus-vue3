/** @type {import("tailwindcss").Config} */
export default {
	content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
	theme: {
		extend: {
			fontFamily: {
				sans: [
					"Montserrat Alternates",
					"ui-sans-serif",
					"system-ui",
					"-apple-system",
					"BlinkMacSystemFont",
					'"Segoe UI"',
					"Roboto",
					"Helvetica",
					"Arial",
					'"Apple Color Emoji"',
					'"Segoe UI Emoji"',
				],
			},
		},
	},
	plugins: [],
}
