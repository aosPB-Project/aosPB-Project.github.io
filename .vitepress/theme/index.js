import DefaultTheme from 'vitepress/theme'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (typeof window === 'undefined') return

    const syncFavicon = () => {
      const isDark = document.documentElement.classList.contains('dark')
      const href = isDark ? '/logo-dark.svg' : '/logo-light.svg'
      let link = document.querySelector('link[rel="icon"]')
      if (!link) {
        link = document.createElement('link')
        link.rel = 'icon'
        link.type = 'image/svg+xml'
        document.head.appendChild(link)
      }
      if (link.getAttribute('href') !== href) {
        link.setAttribute('href', href)
      }
    }

    syncFavicon()

    new MutationObserver(syncFavicon).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
  },
}
