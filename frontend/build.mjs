// Bundles the cards into the integration folder, which HACS installs as is.
// The built file is committed; CI checks that it matches these sources.
import { build } from 'esbuild';

await build({
  entryPoints: ['src/index.ts'],
  outfile: '../custom_components/taskbandit/frontend/taskbandit-cards.js',
  bundle: true,
  format: 'esm',
  target: 'es2022',
  minify: true,
  charset: 'utf8',
  legalComments: 'eof',
  banner: {
    js: '/* TaskBandit dashboard cards. Built from frontend/src; do not edit by hand. */',
  },
});
