"use client";

import { UtilityBar } from "@/components/navbar/utility-bar";
import { Navbar } from "@/components/navbar/navbar";
import { CartDrawer } from "@/components/cart/cart-drawer";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50 bg-ivory/95 backdrop-blur-md">
      <UtilityBar />
      <Navbar />
      <CartDrawer />
    </div>
  );
}
