import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import icon from 'astro-icon';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
    site: 'https://pedromontanez.dev',
    integrations: [tailwind(), icon()],
    adapter: cloudflare()
});