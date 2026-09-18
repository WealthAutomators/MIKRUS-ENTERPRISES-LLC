"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { navigationLinks } from "@/data/navigation";
import { company } from "@/data/company";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { BrandMark } from "@/components/navbar/brand-mark";
import { SearchOverlay } from "@/components/navbar/search-bar";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { itemCount, openCart } = useCart();
  const { wishlist } = useWishlist();

  const leftLinks = navigationLinks.slice(0, 4);
  const rightLinks = navigationLinks.slice(4);

  return (
    <header className="border-b border-border bg-ivory/90">
      <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <nav className="hidden min-w-0 flex-1 lg:block" aria-label="Primary">
          <ul className="flex items-center gap-1">
            {leftLinks.map((link) => (
              <li
                key={link.href}
                className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className="block px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
                {link.children && activeDropdown === link.label && (
                  <div className="absolute left-0 top-full z-50 min-w-[240px] border border-border bg-ivory py-3 shadow-[0_12px_40px_rgba(44,42,38,0.08)]">
                    {link.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <BrandMark className="mx-auto shrink-0 lg:mx-0" />

        <div className="flex min-w-0 flex-1 items-center justify-end gap-1">
          <nav className="mr-2 hidden xl:block" aria-label="Secondary">
            <ul className="flex items-center">
              {rightLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block px-3 py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-foreground/80 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search className="h-[18px] w-[18px]" />
          </Button>

          <Button variant="ghost" size="icon" asChild className="hidden h-10 w-10 sm:inline-flex">
            <Link href="/profile" aria-label="Account">
              <User className="h-[18px] w-[18px]" />
            </Link>
          </Button>

          <Button variant="ghost" size="icon" asChild className="relative h-10 w-10">
            <Link href="/wishlist" aria-label="Wishlist">
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-sage px-1 text-[9px] font-medium text-primary-foreground">
                  {wishlist.length}
                </span>
              )}
            </Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative h-10 w-10"
            onClick={openCart}
            aria-label="Cart"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {itemCount > 0 && (
              <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-medium text-primary-foreground">
                {itemCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              className="absolute inset-0 bg-foreground/40"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="absolute inset-y-0 left-0 flex w-[min(100%,22rem)] flex-col bg-ivory shadow-2xl"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-5">
                <BrandMark compact />
                <Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close menu">
                  <X className="h-5 w-5" />
                </Button>
              </div>
              <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile">
                <p className="mb-4 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Shop</p>
                <ul className="space-y-1">
                  {navigationLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block py-2.5 font-serif text-2xl text-foreground"
                        onClick={() => setMobileOpen(false)}
                      >
                        {link.label}
                      </Link>
                      {link.children && (
                        <ul className="mb-4 ml-1 space-y-1 border-l border-border pl-4">
                          {link.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block py-1.5 text-sm text-muted-foreground"
                                onClick={() => setMobileOpen(false)}
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-2 border-t border-border pt-6 text-sm">
                  <Link href="/profile" className="block py-1.5" onClick={() => setMobileOpen(false)}>
                    Account
                  </Link>
                  <Link href="/about" className="block py-1.5" onClick={() => setMobileOpen(false)}>
                    About
                  </Link>
                  <Link href="/contact" className="block py-1.5" onClick={() => setMobileOpen(false)}>
                    Contact
                  </Link>
                </div>
              </nav>
              <div className="border-t border-border px-5 py-4 text-xs leading-relaxed text-muted-foreground">
                {company.address.street}
                <br />
                {company.address.city}, {company.address.state} {company.address.zip}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
