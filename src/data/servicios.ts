export interface Servicio {
	icon: string;
	title: string;
	description: string;
}

export const servicios: Servicio[] = [
	{
		icon: 'lucide:git-branch',
		title: 'Automatización',
		description:
			'Flujos automatizados con n8n, bots conversacionales, integración WhatsApp Business y Telegram.',
	},
	{
		icon: 'lucide:layout-dashboard',
		title: 'Web Apps',
		description:
			'Aplicaciones modernas con React, Astro, Laravel + Inertia. Performance y UX como prioridad.',
	},
	{
		icon: 'lucide:plug-zap',
		title: 'APIs & Integraciones',
		description:
			'Conecto sistemas que no se hablan entre sí. APIs RESTful, webhooks, eventos asíncronos y sincronización de datos entre servicios externos.',
	},
	{
		icon: 'lucide:layers',
		title: 'Arquitectura',
		description:
			'Diseño de sistemas escalables, bases de datos relacionales, self-hosting estratégico para reducir costos.',
	},
];
