
import { ArrowUpRight } from "lucide-react";
import { Button } from "@commercehub/ui";

export default function PromoBanner() {
  return (
    <section className="w-full px-5 py-12 sm:px-8 lg:px-12 xl:px-16">
      <div className="grid min-h-[380px] grid-cols-1 overflow-hidden bg-[#111111] md:grid-cols-2">

        {/* Content */}
        <div className="flex flex-col items-start justify-center px-7 py-12 text-white sm:px-12 lg:px-16">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-400">
            The CommerceHub edit
          </span>

          <h2 className="mt-6 max-w-lg text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            A little something
            <span className="block text-neutral-400">
              for every day.
            </span>
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-neutral-400">
            Discover thoughtfully selected products and find
            something that fits your everyday.
          </p>

          <Button
            variant="white"
            className="group mt-8 rounded-full px-7 py-3"
          >
            Discover More
            <ArrowUpRight
              size={16}
              className="ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Button>
        </div>

        {/* Image */}
        <div className="min-h-[280px] overflow-hidden md:min-h-full">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400"
            alt="Curated lifestyle collection"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

      </div>
    </section>
  );
}
