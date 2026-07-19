import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:px-6 md:py-20">
        <div className="flex flex-col items-start gap-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground">
            New Collection Live
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-balance text-foreground md:text-5xl lg:text-6xl">
            Drape yourself in stories woven with love
          </h1>
          <p className="max-w-md leading-relaxed text-pretty text-muted-foreground">
            Handpicked sarees, kurtis, dress materials, and handcrafted jewelry — curated
            piece by piece for the woman who loves timeless elegance.
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#shop"
              className="rounded-md bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Shop the Collection
            </a>
            <a
              href="#collections"
              className="rounded-md border border-primary px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-secondary"
            >
              Browse Categories
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg md:aspect-[3/4]">
          <Image
            src="/images/hero-saree.png"
            alt="Woman wearing a terracotta and gold handloom silk saree"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  )
}
