import { defineConfig } from 'vitepress'
import { pagefindPlugin } from 'vitepress-plugin-pagefind'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  lastUpdated: true,
  title: "aosPB-Project",
  description: "A VitePress Site",
  lang: 'en-US',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
  ],
  vite: {
    plugins: [pagefindPlugin({
        locales: {
          root: {
            btnPlaceholder: 'Search',
            emptyText: 'No results found',
            heading: 'Total: {{searchResult}} search results.',
          },
        },
      }
    )],
  },
  themeConfig: {
    logo: {
      light: '/logo-light.svg',
      dark: '/logo-dark.svg',
      alt: 'aosPB-Project',
    },
    lastUpdated: {
      text: 'Last Garnished at',
      formatOptions: {
        dateStyle: 'full',
        timeStyle: 'short',
      }
    },
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Donate', link: 'https://buymeacoffee.com/sajid72543' },
      { text: 'Apply Official', link: 'https://github.com/aosPB-Project/aosPB_official_devices/blob/15.2/README.md' },
      { text: 'Privacy Policy', link: '/privacy' }
    ],

    sidebar: [
      {
        text: 'Contents',
        items: [
          { text: 'Source Changelog', link: '/src/changelog/changelog.md' },
          { text: 'Officially Supported Devices', link: '/src/devices/devices.md' },
          { text: 'Privacy Policy', link: '/privacy' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/aosPB-Project' },
      { icon: 'telegram', link: 'https://t.me/aospb_chat' }
    ],

    footer: {
      message: 'Made with 💔 by Sajid for aosPB-Project',
      copyright: '<a href="/privacy">Privacy Policy</a>',
    },
  }
})
