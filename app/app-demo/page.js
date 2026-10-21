import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Prototype from "@/components/Prototype";

export const metadata = {
  title: "Reno Mobile App | Interactive Prototype",
  description: "Try the Reno Technologies mobile app: click through the real screens like a working app.",
};

export default function AppDemo() {
  return (
    <main className="relative overflow-hidden pt-8 pb-20">
      <div className="bg-grid" />
      <div className="blob" style={{ width: 420, height: 420, background: "var(--teal)", top: -120, left: -120 }} />
      <div className="blob" style={{ width: 380, height: 380, background: "var(--cyan)", bottom: -120, right: -100 }} />
      <div className="container-x relative">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--teal-2)]">
          <ArrowLeft size={16} /> Back to Reno Technologies
        </Link>
        <div className="mx-auto my-8 max-w-2xl text-center">
          <span className="eyebrow"><i /> Interactive prototype</span>
          <h1 className="font-display mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
            Reno Mobile, <span className="grad-text">try it yourself</span>
          </h1>
          <p className="mt-4 text-[var(--muted)]">
            Click through the real app screens: login, OTP, dashboard, POS, sales, purchase and accounts.
          </p>
        </div>
        <Prototype />
      </div>
    </main>
  );
}
