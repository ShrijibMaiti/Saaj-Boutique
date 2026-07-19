import Image from 'next/image'
import { categories } from '@/lib/products'

export function Collections() {
  return (
    <section id="collections" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="mb-10 flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground">
            Curated For You
          </p>
          <h2 className="font-serif text-3xl font-semibold text-balance text-foreground md:text-4xl">
            Shop by Collection
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {categories.map((category) => (
            <a
              key={category.name}
              href="#shop"
              className="group flex flex-col gap-3"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg">
                <Image
                  src={category.image || '/placeholder.svg'}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
              <span className="text-center text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                {category.name}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
