import Image from 'next/image'
import { products, formatINR, FACEBOOK_URL } from '@/lib/products'

export function ProductGrid() {
  return (
    <section id="shop">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground">
            Fresh Arrivals
          </p>
          <h2 className="font-serif text-3xl font-semibold text-balance text-foreground md:text-4xl">
            Our Latest Picks
          </h2>
          <p className="max-w-lg leading-relaxed text-pretty text-muted-foreground">
            Every piece is handpicked in limited quantities. Message us on Facebook to
            reserve yours before it&apos;s gone.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <article key={product.id} className="group flex flex-col gap-3">
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                <Image
                  src={product.image || '/placeholder.svg'}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                {product.badge && (
                  <span className="absolute left-3 top-3 rounded-sm bg-accent px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">
                    {product.badge}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  {product.category}
                </p>
                <h3 className="text-sm font-medium leading-snug text-pretty text-foreground">
                  {product.name}
                </h3>
                <p className="flex items-baseline gap-2">
                  <span className="text-sm font-semibold text-primary">
                    {formatINR(product.price)}
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs text-muted-foreground line-through">
                      {formatINR(product.originalPrice)}
                    </span>
                  )}
                </p>
              </div>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto rounded-md border border-primary px-3 py-2 text-center text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                DM to Order
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
