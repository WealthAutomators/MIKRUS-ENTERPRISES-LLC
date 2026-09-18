"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { searchProducts } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { Input } from "@/components/ui/input";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchResults = searchQuery.length > 0 ? searchProducts(searchQuery).slice(0, 6) : [];

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchQuery("");
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button className="absolute inset-0 bg-foreground/35" aria-label="Close search" onClick={onClose} />
          <motion.div
            className="relative mx-auto mt-16 w-[min(100%-2rem,40rem)] border border-border bg-ivory p-5 shadow-[0_20px_60px_rgba(44,42,38,0.12)] md:p-7"
            initial={{ y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">Search the shop</p>
              <button onClick={onClose} aria-label="Close search" className="p-1 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSearchSubmit}>
              <div className="relative">
                <Search className="absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  ref={inputRef}
                  type="search"
                  placeholder="Linen, kettle, notebook, travel…"
                  className="h-12 rounded-none border-0 border-b border-border bg-transparent pl-7 pr-2 shadow-none focus-visible:ring-0"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>
            {searchQuery.trim().length > 0 && (
              <div className="mt-4">
                {searchResults.length > 0 ? (
                  <ul>
                    {searchResults.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/product/${product.slug}`}
                          className="flex items-center gap-3 py-2.5 transition-colors hover:bg-muted/60"
                          onClick={onClose}
                        >
                          <div className="relative h-12 w-12 shrink-0 overflow-hidden bg-muted">
                            <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="48px" />
                          </div>
                          <div>
                            <p className="text-sm">{product.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {product.category} · {formatPrice(product.salePrice ?? product.price)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                    <li>
                      <button
                        type="button"
                        className="mt-2 w-full py-2 text-left text-[11px] uppercase tracking-[0.18em] text-foreground"
                        onClick={() => {
                          router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
                          onClose();
                        }}
                      >
                        View all results
                      </button>
                    </li>
                  </ul>
                ) : (
                  <p className="py-4 text-sm text-muted-foreground">
                    No products found for “{searchQuery}”.
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function SearchBar() {
  return null;
}
