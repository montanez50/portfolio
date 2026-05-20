export interface SideProject {
	title: string;
	description: string;
	stack: string[];
	link?: string;
}

export const sideProjects: SideProject[] = [
	{
		title: 'Vex · App Móvil',
		description:
			'Versión móvil nativa de Vex (consultor de tasas del dólar BCV, euro BCV y USDT en Venezuela) en React Native + Expo. Apps cross-platform para Android e iOS sobre una web existente.',
		stack: ['React Native', 'Expo', 'iOS', 'Android'],
		link: 'https://github.com/montanez50/open-cambio',
	},
	{
		title: 'GameBoy Emulator',
		description:
			'Emulador funcional de Game Boy escrito desde cero, capaz de ejecutar ROMs reales como Pokémon Red, Zelda y Super Mario Land 2. Documentación de arquitectura propia.',
		stack: ['TypeScript', 'Canvas API', 'Emulation'],
		link: 'https://gameboy-emu.pedromonta549.workers.dev/',
	},
	{
		title: 'Note-to-Task · Extensión VS Code',
		description:
			'Convierte los TODOs perdidos en tu código en tareas reales. Detecta comentarios TODO, FIXME, HACK, BUG, PERF y tags personalizables, los agrupa en un panel exportable y nunca más se pierden en el repo. Multi-idioma, colores e íconos configurables por tag.',
		stack: ['TypeScript', 'VS Code API'],
		link: 'https://github.com/montanez50/note-to-task',
	},
	{
		title: 'Billing Hub',
		description:
			'Sistema SaaS de gestión de facturación, seguimiento de pagos y generación de reportes en PDF con stack moderno serverless.',
		stack: ['Astro 5', 'Svelte 5', 'Supabase'],
		link: 'https://billing-hub.pedromonta549.workers.dev/login',
	},
];
