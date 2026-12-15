
import { categories } from "../../data/homepage";

export default function CategorySection() {
  return (
    <section className="px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-muted">
            Browse collections
          </p>

          <h2 className="text-3xl font-bold tracking-tight text-brand-black md:text-4xl">
            Shop by category
          </h2>
        </div>

        <a
          href="/categories"
          className="hidden text-sm font-medium text-brand-black underline underline-offset-4 transition-colors hover:text-brand-muted sm:block"
        >
          View all categories
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {categories.map((category) => (
          <a
            key={category.id}
            href={category.href}
            className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-neutral-100"
          >
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="absolute inset-x-0 bottom-0 p-4 text-white sm:p-6">
              <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                {category.name}
              </h3>

              <p className="mt-1 hidden text-sm text-white/80 sm:block">
                {category.description}
              </p>

              <span className="mt-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider">
                Explore
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
