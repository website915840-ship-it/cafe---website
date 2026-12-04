import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {
  CONFIGURED_ORIGIN,
  PAGE_SEO,
  PUBLIC_TABS,
  buildRobotsTxt,
  buildSitemapXml,
  normalizeOrigin,
} from './src/utils/seo';
import {renderRouteSeoHtml} from './src/utils/seoHtml';

export default defineConfig(() => {
  const envOrigin = normalizeOrigin(process.env.APP_URL);
  const isLegacyStudioUrl = /ais-(dev|pre)-.*\.run\.app/i.test(envOrigin);
  const configuredOrigin =
    !envOrigin || isLegacyStudioUrl ? CONFIGURED_ORIGIN : envOrigin;

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'velora-seo-assets',
        transformIndexHtml(
          html: string,
          ctx: {originalUrl?: string; path?: string},
        ): string {
          const baseHtml =
            configuredOrigin === CONFIGURED_ORIGIN
              ? html
              : html.replaceAll(CONFIGURED_ORIGIN, configuredOrigin);
          const routePath = ctx?.originalUrl || ctx?.path || '/';
          return renderRouteSeoHtml(baseHtml, routePath, configuredOrigin);
        },
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const url = req.url?.split('?')[0];
            if (url === '/sitemap.xml') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/xml; charset=utf-8');
              res.end(buildSitemapXml(configuredOrigin));
              return;
            }
            if (url === '/robots.txt') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
              res.end(buildRobotsTxt(configuredOrigin));
              return;
            }
            next();
          });
        },
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const rootHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(distDir)) {
            fs.writeFileSync(
              path.join(distDir, 'sitemap.xml'),
              buildSitemapXml(configuredOrigin),
              'utf-8',
            );
            fs.writeFileSync(
              path.join(distDir, 'robots.txt'),
              buildRobotsTxt(configuredOrigin),
              'utf-8',
            );
            if (fs.existsSync(rootHtmlPath)) {
              const builtHtml = fs.readFileSync(rootHtmlPath, 'utf-8');
              for (const tab of PUBLIC_TABS) {
                const routePath = PAGE_SEO[tab].path;
                const routeHtml = renderRouteSeoHtml(
                  builtHtml,
                  routePath,
                  configuredOrigin,
                );
                if (routePath === '/') {
                  fs.writeFileSync(rootHtmlPath, routeHtml, 'utf-8');
                } else {
                  const subDir = path.join(distDir, routePath.replace(/^\//, ''));
                  fs.mkdirSync(subDir, {recursive: true});
                  fs.writeFileSync(
                    path.join(subDir, 'index.html'),
                    routeHtml,
                    'utf-8',
                  );
                }
              }
            }
          }
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
