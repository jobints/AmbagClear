import Link from "next/link";
import { ArrowRight, BookOpen, ShieldCheck, Wallet } from "lucide-react";
import InfoCard from "@/components/InfoCard";
import StatusBadge from "@/components/StatusBadge";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-12">
      <section className="grid min-h-[520px] items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <StatusBadge label="Stellar testnet MVP" tone="warn" />
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-normal text-ink sm:text-6xl">
            AmbagClear
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/75">
            AmbagClear helps groups split expenses, settle balances on Stellar testnet, and prove every payment with public transaction links.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/group" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-marine px-5 py-3 text-sm font-bold text-white">
              Start group <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/demo" className="inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/15 bg-white px-5 py-3 text-sm font-bold text-ink">
              Demo script
            </Link>
          </div>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white p-5 shadow-soft">
          <div className="grid gap-3">
            {[
              ["Angelo paid", "900 XLM", "Food for thesis overnight"],
              ["Bea paid", "300 XLM", "Printing"],
              ["Carlo settles", "400 XLM", "Freighter transaction proof"]
            ].map(([label, value, detail]) => (
              <div key={label} className="rounded-md border border-ink/10 p-4">
                <p className="text-sm font-semibold text-ink/55">{label}</p>
                <p className="mt-1 text-3xl font-black text-marine">{value}</p>
                <p className="mt-1 text-sm text-ink/65">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-4 py-8 md:grid-cols-3">
        <InfoCard title="Problem" accent="coral">
          Group expenses often get lost in chats and screenshots. AmbagClear gives your group one shared tracker for who paid, who owes, and who already settled.
        </InfoCard>
        <InfoCard title="Solution" accent="mint">
          A shared expense room calculates balances, suggests who pays whom, and stores the Stellar testnet transaction hash for each settlement.
        </InfoCard>
        <InfoCard title="Why Stellar" accent="gold">
          Testnet payments make the judging demo visible and verifiable with public Stellar Expert links while keeping the MVP scoped.
        </InfoCard>
      </section>

      <section className="grid gap-4 pb-12 md:grid-cols-3">
        <InfoCard title="Track balances">
          <BookOpen className="mb-3 h-6 w-6 text-marine" />
          Members, expenses, shares, and simplified settlements stay in browser localStorage for the MVP.
        </InfoCard>
        <InfoCard title="Settle with Freighter">
          <Wallet className="mb-3 h-6 w-6 text-marine" />
          The paying member signs a native XLM payment on Stellar testnet without any secret key entry.
        </InfoCard>
        <InfoCard title="Public proof">
          <ShieldCheck className="mb-3 h-6 w-6 text-marine" />
          Every saved settlement shows its transaction hash and a Stellar Expert testnet link.
        </InfoCard>
      </section>
    </div>
  );
}
