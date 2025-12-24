export const dynamic = "force-dynamic";

import type { Metadata } from "next";
import { CheckoutContent } from "@/components/checkout/content";

export const metadata: Metadata = {
  title: "Checkout – Amp One",
  description: "Complete your purchase and start your Spotify growth campaign.",
};

export default function CheckoutPage() {
  return <CheckoutContent />;
}
