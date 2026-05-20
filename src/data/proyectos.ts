export interface Proyecto {
	title: string;
	tag?: string;
	description: string;
	bullets?: string[];
	stack: string[];
	link?: string;
	linkLabel?: string;
}

export const proyectos: Proyecto[] = [
	{
		title: 'Plataforma SaaS de Ticketing y Eventos',
		tag: 'Actualidad · Bajo NDA',
		description:
			'Colaboro como Full Stack Developer en múltiples productos de un ecosistema SaaS de ticketing y eventos:',
		bullets: [
			'Frontend principal de la plataforma',
			'Editor visual de planos de venues con gráficos en tiempo real',
			'Visualizador interactivo de mapas de asientos',
			'Sitio web institucional',
			'Agente conversacional con IA para atención al cliente',
		],
		stack: ['React', 'TypeScript', 'Laravel', 'Cloud'],
	},
	{
		title: 'Sistema de Planificación y Seguimiento Empresarial',
		tag: 'Tesis · Ingeniería de Sistemas',
		description:
			'Sistema integral de planificación mensual con ejecución diaria. Empleados cargan plan del mes, registran tareas diarias y supervisores reciben dashboards de avance.',
		stack: ['Laravel', 'React', 'Inertia.js', 'MySQL'],
	},
	{
		title: 'WhatsApp Business · EvolutionAPI + Chatwoot',
		tag: 'En desarrollo activo',
		description:
			'Stack open source self-hosted que unifica WhatsApp con flujos de atención multicanal. Bots de calificación de leads, integración con n8n y control total de los datos.',
		stack: ['EvolutionAPI', 'Chatwoot', 'n8n', 'WhatsApp API'],
	},
	{
		title: 'Soluciones Digitales · Contraloría del Estado Monagas',
		tag: 'Sector público',
		description:
			'Colaboraciones a lo largo de los años: SIACE (sistema administrativo integrado en PHP/MySQL) y sitio web institucional moderno con Astro. Relación de largo plazo con cliente del sector público.',
		stack: ['PHP', 'MySQL', 'Astro', 'Tailwind'],
		link: 'https://cem-astro.pages.dev/',
		linkLabel: 'Ver sitio web',
	},
	{
		title: 'Intranet Institucional + Módulo de Evaluación de Desempeño',
		tag: 'Proyecto institucional · Pasantía',
		description:
			'Intranet completa para comunicación interna, gestión de personal y módulo de evaluación de desempeño con criterios configurables y reportes consolidados por área.',
		stack: ['PHP', 'MySQL'],
	},
	{
		title: 'Bot Conversacional en Telegram',
		tag: 'Exploración técnica',
		description:
			'Bot con flujos conversacionales, manejo de estado, integraciones a APIs externas. Fundación técnica para los sistemas de automatización WhatsApp Business que hoy ofrezco a clientes.',
		stack: ['PHP', 'Telegram API', 'Webhooks'],
	},
];
