import seo from './scripts/seo/plugin.mjs'

export default {
  base: '/',
  plugins: [seo()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'esbuild'
  }
}
