"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";
import { getEffectivePrice } from "@/data/products";
import { Button } from "@/components/ui/button";
import { QuantitySelector } from "@/components/ui/quantity-selector";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function CartDrawer() {
  const { items, itemCount, subtotal, removeFromCart, updateQuantity, isCartOpen, closeCart } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="absolute inset-0 bg-foreground/40" aria-label="Close cart" onClick={closeCart} />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-[min(100%,28rem)] flex-col bg-ivory shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-drawer-title"
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-5">
              <div>
                <h2 id="cart-drawer-title" className="font-serif text-2xl">
                  Cart
                </h2>
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {itemCount} {itemCount === 1 ? "piece" : "pieces"}
                </p>
              </div>
              <Button variant="ghost" size="icon" onClick={closeCart} aria-label="Close cart">
                <X className="h-5 w-5" />
              </Button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <p className="text-muted-foreground">Your cart is empty.</p>
                <Button asChild className="mt-6" onClick={closeCart}>
                  <Link href="/shop">Continue shopping</Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {remaining > 0 ? (
                    <p className="mb-4 border border-border bg-muted/50 px-3 py-2 text-xs text-muted-foreground">
                      {formatPrice(remaining)} more for complimentary shipping.
                    </p>
                  ) : (
                    <p className="mb-4 text-xs uppercase tracking-[0.16em] text-sage">Complimentary shipping applied</p>
                  )}
                  <ul className="space-y-5">
                    {items.map((item) => (
                      <li key={item.product.id} className="flex gap-3">
                        <Link
                          href={`/product/${item.product.slug}`}
                          className="relative h-24 w-20 shrink-0 overflow-hidden bg-muted"
                          onClick={closeCart}
                        >
                          <Image
                            src={item.product.images[0]}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                            sizes="80px"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="text-sm leading-snug hover:underline"
                            onClick={closeCart}
                          >
                            {item.product.name}
                          </Link>
                          <p className="mt-1 text-xs text-muted-foreground">{item.product.category}</p>
                          <p className="mt-1 text-sm">{formatPrice(getEffectivePrice(item.product))}</p>
                          <div className="mt-2 flex items-center justify-between">
                            <QuantitySelector
                              quantity={item.quantity}
                              onChange={(q) => updateQuantity(item.product.id, q)}
                            />
                            <button
                              className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground hover:text-foreground"
                              onClick={() => removeFromCart(item.product.id)}
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border px-5 py-5">
                  <div className="mb-4 flex items-center justify-between text-sm">
                    <span className="uppercase tracking-[0.14em] text-muted-foreground">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <Button asChild className="w-full" size="lg" onClick={closeCart}>
                    <Link href="/checkout">Checkout</Link>
                  </Button>
                  <Button asChild variant="secondary" className="mt-2 w-full" onClick={closeCart}>
                    <Link href="/cart">View cart</Link>
                  </Button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
