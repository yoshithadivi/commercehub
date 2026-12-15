
const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "Categories", href: "/categories" },
    { label: "New Arrivals", href: "/new-arrivals" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
  ],
  support: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};

export default function StoreFooter() {
  return (
    <footer className="w-full bg-[#111111] text-white">
      <div className="px-5 pb-10 pt-14 sm:px-8 lg:px-12 xl:px-16">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="/"
              className="inline-block text-2xl font-bold tracking-tight"
            >
              CommerceHub<span className="text-neutral-400">.</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-400">
              Discover products, explore collections and find the things
              that make everyday life better.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="mb-5 text-sm font-semibold">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-5 text-sm font-semibold">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="mb-5 text-sm font-semibold">Customer Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-4 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} CommerceHub. All rights reserved.
          </p>

          <p className="text-xs text-neutral-500">
            Designed for a simpler shopping experience.
          </p>
        </div>
      </div>
    </footer>
  );
}
