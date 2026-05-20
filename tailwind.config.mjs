/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				background: '#0A0A0A',
				surface: '#131313',
				'surface-2': '#1A1A1A',
				border: {
					DEFAULT: '#262626',
					hover: '#404040',
				},
				accent: {
					DEFAULT: '#00D084',
					bright: '#31e193',
				},
				text: {
					primary: '#FAFAFA',
					secondary: '#BACBBD',
					muted: '#859588',
				},
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
				mono: ['JetBrains Mono', 'monospace'],
			},
			animation: {
				pulse: 'pulse 2s infinite',
			},
		},
	},
	plugins: [],
};
