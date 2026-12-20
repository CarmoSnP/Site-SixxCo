import { Outlet, ScrollRestoration } from 'react-router'
import { useSmoothScroll } from '@/app/hooks/use-smooth-scroll'
import { useI18n } from '@/app/i18n/i18n'
import { ContactSection } from '@/views/components/contact/contact-section'
import { Footer } from '@/views/components/layout/footer'
import { Header } from '@/views/components/layout/header'

export function RootLayout() {
  useSmoothScroll()
  const { t } = useI18n()

  return (
    <>
      <a
        className="sr-only text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:rounded-full focus:bg-yellow focus:px-4 focus:py-2"
        href="#conteudo"
      >
        {t.common.skipToContent}
      </a>
      <Header />
      <main id="conteudo">
        <Outlet />
        <ContactSection />
      </main>
      <Footer />
      <ScrollRestoration getKey={location => (location.key === 'default' ? location.pathname : location.key)} />
    </>
  )
}
