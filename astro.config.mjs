// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

import cloudflare from '@astrojs/cloudflare';
import starlightOpenAPI, { openAPISidebarGroups } from 'starlight-openapi'

// https://astro.build/config
export default defineConfig({
  base: 'api',
  integrations: [
      starlight({
          title: 'My Docs',
          social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/withastro/starlight' }],
          sidebar: openAPISidebarGroups,
          plugins: [
              starlightOpenAPI([
                  {
                      base: 'petstore',
                      schema: './src/schemas/petstore.json',
                  },
              ]),
          ],
      }),
	],

  adapter: cloudflare(),
});
