// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import { unified } from '@astrojs/markdown-remark';

// The canonical site URL. On Netlify, `URL` is set automatically to the site's
// primary domain at build time. Set SITE_URL to override (e.g. a custom domain).
const site = process.env.SITE_URL || process.env.URL || 'http://localhost:4321';

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/contact/thanks'),
    }),
  ],
  markdown: {
    // Remark/rehype pipeline: maths (KaTeX), heading ids for the table of contents.
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeSlug, rehypeKatex] }),
    shikiConfig: { theme: 'github-light-high-contrast', wrap: true },
  },
  image: {
    responsiveStyles: true,
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
