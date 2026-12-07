import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const siteUrl = (
    env.VITE_SITE_URL ||
    process.env.URL ||
    process.env.DEPLOY_PRIME_URL ||
    'https://atelierlumiere.example.com'
  ).replace(/\/$/, '');
  const googleVerification = env.VITE_GOOGLE_SITE_VERIFICATION?.trim() || '';

  return {
    plugins: [
      react(),
      {
        name: 'inject-seo-urls',
        transformIndexHtml(html) {
          let updated = html.replaceAll('__SITE_URL__', siteUrl);
          if (googleVerification) {
            updated = updated.replace(
              '<!-- __GOOGLE_VERIFICATION__ -->',
              `<meta name="google-site-verification" content="${googleVerification}" />`,
            );
          } else {
            updated = updated.replace('<!-- __GOOGLE_VERIFICATION__ -->\n', '');
            updated = updated.replace('<!-- __GOOGLE_VERIFICATION__ -->', '');
          }
          return updated;
        },
      },
    ],
  };
});
