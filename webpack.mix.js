let mix = require('laravel-mix');

require('laravel-mix-purgecss')

mix.postCss('src/tailwind.pcss', 'dist', [
  require('tailwindcss'),
])

mix.purgeCss({
  enabled: false, // Remove this line to enable PurgeCSS.
  folders: ['templates'],
  extensions: ['html', 'php', 'twig'],
  whitelistPatterns: [],
  whitelistPatternsChildren: []
})
