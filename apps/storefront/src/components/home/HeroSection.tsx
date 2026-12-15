import { Button } from "@commercehub/ui";

export default function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[520px] items-center justify-center overflow-hidden bg-neutral-900 md:min-h-[620px]">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=2000"
        alt="Modern shopping experience"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

      {/* Content */}
      <div className="w-full px-5 py-20 sm:px-8 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-4xl text-center text-white">
          <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
            Welcome to CommerceHub
          </p>

          <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
            Everything you need.
            <br />
            Nothing you don't.
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-white/80 md:text-lg">
            Discover products, explore collections and find the things that make
            everyday life better.
          </p>

          <div className="mt-9 flex justify-center">
            <Button
              variant="white"
              className="rounded-full px-8 py-3"
            >
              Explore Collections
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="absolute bottom-6 left-5 hidden text-xs font-medium uppercase tracking-widest text-white/70 sm:left-8 lg:left-12 xl:left-16 md:block">
        Discover. Explore. Experience.
      </div>

      <div className="absolute bottom-6 right-5 hidden text-xs text-white/70 sm:right-8 lg:right-12 xl:right-16 md:block">
        01 / CommerceHub
      </div>
    </section>
  );
}
