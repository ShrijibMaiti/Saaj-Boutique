import { MessageCircle } from 'lucide-react'
import { FacebookIcon } from '@/components/facebook-icon'
import { FACEBOOK_URL } from '@/lib/products'

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-16">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="flex flex-col gap-1">
            <span className="font-serif text-3xl font-semibold">Saaj Boutique</span>
            <span className="text-xs uppercase tracking-[0.25em] opacity-80">
              Handpicked Ethnic Wear
            </span>
          </div>
          <p className="max-w-md leading-relaxed text-pretty opacity-90">
            Ready to order or have a question? Message us on Facebook — we reply fast and
            love helping you find the perfect piece.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-5 py-3 text-sm font-medium text-primary transition-opacity hover:opacity-90"
            >
              <FacebookIcon className="size-4" />
              Message on Facebook
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/40 px-5 py-3 text-sm font-medium transition-colors hover:bg-primary-foreground/10"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              DM to Order
            </a>
          </div>
          <p className="text-xs opacity-70">
            &copy; {new Date().getFullYear()} Saaj Boutique. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
