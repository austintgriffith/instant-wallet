import { BuyWindow } from "@/components/safe/BuyWindow";

export const metadata = { title: "Buy · Instant Wallet", robots: { index: false } };

/** Where Coinbase sends the buy window back after a purchase: it closes itself (components/safe/BuyWindow.tsx). */
export default function BuyDonePage() {
  return <BuyWindow done />;
}
