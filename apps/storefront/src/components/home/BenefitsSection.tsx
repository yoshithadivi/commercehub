
import {
  Truck,
  ShieldCheck,
  Headset,
  PackageCheck,
} from "lucide-react";

const benefits = [
  {
    icon: Truck,
    title: "Convenient Delivery",
    description: "A simple and convenient delivery experience.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Shopping",
    description: "A shopping experience designed with care.",
  },
  {
    icon: Headset,
    title: "Here to Help",
    description: "Support when you need assistance.",
  },
  {
    icon: PackageCheck,
    title: "Quality Picks",
    description: "Discover products worth bringing home.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="w-full bg-[#111111] px-5 py-14 sm:px-8 lg:px-12 xl:px-16">
      <div className="grid grid-cols-1 gap-8 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div key={benefit.title} className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                <Icon
                  size={21}
                  strokeWidth={1.6}
                  className="text-white"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="text-sm font-semibold text-white">
                  {benefit.title}
                </h3>

                <p className="mt-1 text-xs leading-6 text-neutral-400">
                  {benefit.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
