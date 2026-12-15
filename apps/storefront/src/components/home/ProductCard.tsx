
import type { Product } from "../../data/homepage";

interface ProductCardProps {
  product: Product;
}

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export default function ProductCard({ product }: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) *
          100
      )
    : 0;

  return (
    <article className="group min-w-0">
      <a
        href={`/product/${product.id}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-lg bg-neutral-100"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-brand-black">
            {product.badge}
          </span>
        )}

        {discountPercentage > 0 && (
          <span className="absolute bottom-3 left-3 rounded-full bg-black px-3 py-1.5 text-[10px] font-semibold text-white">
            {discountPercentage}% OFF
          </span>
        )}
      </a>

      <div className="pt-3">
        <p className="text-xs text-brand-muted">{product.category}</p>

        <a href={`/product/${product.id}`}>
          <h3 className="mt-1 line-clamp-2 text-sm font-medium leading-6 text-brand-black transition-colors group-hover:text-brand-muted sm:text-base">
            {product.name}
          </h3>
        </a>

        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-sm font-semibold text-brand-black">
            {currencyFormatter.format(product.price)}
          </span>

          {product.originalPrice && (
            <span className="text-xs text-brand-muted line-through">
              {currencyFormatter.format(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
