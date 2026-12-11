// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://cyclotron.page',
  vite: { plugins: [tailwindcss()] },
  env: {
    schema: {
      // PostHog project key. Optional: builds without it skip analytics.
      PUBLIC_POSTHOG_KEY: envField.string({ context: 'client', access: 'public', optional: true }),
    },
  },
});
