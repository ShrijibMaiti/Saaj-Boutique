import Link from 'next/link'
import { FacebookIcon } from '@/components/facebook-icon'
import { FACEBOOK_URL } from '@/lib/products'

const navLinks = [
  { label: 'Shop', href: '#shop' },
  { label: 'Collections', href: '#collections' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="#" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-wide text-primary">
            Saaj Boutique
          </span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Handpicked Ethnic Wear
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          <FacebookIcon className="size-4" />
          <span className="hidden sm:inline">Follow Us</span>
          <span className="sr-only sm:hidden">Follow us on Facebook</span>
        </a>
      </div>
    </header>
  )
}
