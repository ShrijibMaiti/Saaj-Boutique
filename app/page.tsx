import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { BestSellers } from '@/components/best-sellers'
import { Collections } from '@/components/collections'
import { WhatsAppFab } from '@/components/whatsapp-fab'
import { ProductGrid } from '@/components/product-grid'
import { About } from '@/components/about'
import { SiteFooter } from '@/components/site-footer'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <BestSellers />
        <Collections />
        <ProductGrid />
        <About />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  )
}
