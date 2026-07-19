import { Heart, Package, Sparkles } from 'lucide-react'

const values = [
  {
    icon: Sparkles,
    title: 'Handpicked Curation',
    description:
      'Every saree, kurti, and accessory is personally selected for quality, craftsmanship, and that special something.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    description:
      'We work with artisans and small weavers, bringing you pieces that carry stories — not mass-produced fashion.',
  },
  {
    icon: Package,
    title: 'Delivered to Your Door',
    description:
      'Order through Facebook or WhatsApp and we ship across India with careful packaging and quick dispatch.',
  },
]

export function About() {
  return (
    <section id="about" className="bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
        <div className="mb-12 flex flex-col items-center gap-3 text-center">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-accent-foreground">
            Our Story
          </p>
          <h2 className="font-serif text-3xl font-semibold text-balance text-foreground md:text-4xl">
            Why Saaj Boutique
          </h2>
          <p className="max-w-xl leading-relaxed text-pretty text-muted-foreground">
            Saaj began as a small passion project — sharing beautiful ethnic wear with
            friends and family on Facebook. Today, we serve customers across India with
            the same personal touch.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="flex flex-col items-center gap-4 text-center">
              <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <value.icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-foreground">{value.title}</h3>
              <p className="max-w-xs text-sm leading-relaxed text-pretty text-muted-foreground">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
