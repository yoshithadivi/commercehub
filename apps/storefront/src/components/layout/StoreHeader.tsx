
import { useState } from "react";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
];

export default function StoreHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-brand-border bg-white">
      <div className="flex h-20 items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">

        {/* Logo */}
        <a
          href="/"
          className="text-2xl font-bold tracking-tight text-brand-black"
        >
          CommerceHub<span className="text-brand-muted">.</span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-brand-muted transition-colors hover:text-brand-black"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-5">
          <button
            aria-label="Search products"
            className="text-sm font-medium text-brand-black hover:text-brand-muted"
          >
            Search
          </button>

          <button
            aria-label="Account"
            className="hidden text-sm font-medium text-brand-black hover:text-brand-muted sm:block"
          >
            Account
          </button>

          <a
            href="/cart"
            className="text-sm font-medium text-brand-black hover:text-brand-muted"
          >
            Bag (0)
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((previous) => !previous)}
            className="ml-1 text-sm font-medium text-brand-black md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav className="border-t border-brand-border bg-white px-5 py-5 sm:px-8 lg:px-12 xl:px-16 md:hidden">
          <div className="flex flex-col gap-5">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-brand-black"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
