
import { featuredProducts } from "../../data/homepage";
import ProductCard from "./ProductCard";

export default function FeaturedProducts() {
  return (
    <section className="px-5 py-12 sm:px-8 lg:px-12 xl:px-16">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-muted">
            Carefully selected
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-brand-black md:text-4xl">
            Featured products
          </h2>
          <p className="mt-3 text-sm text-brand-muted">
            A few favourites worth discovering.
          </p>
        </div>

        <a
          href="/shop"
          className="hidden text-sm font-medium text-brand-black underline underline-offset-4 sm:block"
        >
          View all products
        </a>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
