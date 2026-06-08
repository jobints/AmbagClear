"use client";

import Link from "next/link";
import { DatabaseZap, Play } from "lucide-react";
import InfoCard from "@/components/InfoCard";
import { clearDemoData, saveExpense, saveGroup, saveMember } from "@/lib/storage";
import { makeId } from "@/lib/format";

const demoKeys = {
  angelo: "GCQVCW5OD2JTAJFJ5VNA5NNOAP5HB3GP4UEO6AJHWCS5IN6XHEF2XZVY",
  bea: "GBRAQDDON7SRU6OVJQ77WAWB3UXVJ5AP3IR6ZXKWRXWFNZ5QHRZVYWNO",
  carlo: "GAYFJSLUV7XKGLRRI44HZ2H3MLVCC2R34LPE4S5VI4A76HS2V7JNHWZO"
};

export default function DemoPage() {
  function loadDemoData() {
    clearDemoData();
    const groupId = makeId("group");
    const angeloId = makeId("member");
    const beaId = makeId("member");
    const carloId = makeId("member");

    saveGroup({
      id: groupId,
      name: "Thesis Overnight Expenses",
      description: "Three students are preparing for a thesis defense and need a clear testnet settlement ledger.",
      eventType: "Thesis group",
      createdAt: new Date().toISOString()
    });
    [
      { id: angeloId, name: "Angelo", publicKey: demoKeys.angelo, note: "Paid food upfront" },
      { id: beaId, name: "Bea", publicKey: demoKeys.bea, note: "Paid printing upfront" },
      { id: carloId, name: "Carlo", publicKey: demoKeys.carlo, note: "Settles via Freighter" }
    ].forEach((member) => saveMember({ ...member, createdAt: new Date().toISOString() }));
    saveExpense({
      id: makeId("expense"),
      title: "Food for thesis overnight",
      amount: 900,
      paidByMemberId: angeloId,
      splitAmongMemberIds: [angeloId, beaId, carloId],
      date: new Date().toISOString().slice(0, 10),
      proofUrl: "https://example.com/food-receipt",
      notes: "Dinner and snacks for defense prep.",
      createdAt: new Date().toISOString()
    });
    saveExpense({
      id: makeId("expense"),
      title: "Printing",
      amount: 300,
      paidByMemberId: beaId,
      splitAmongMemberIds: [angeloId, beaId, carloId],
      date: new Date().toISOString().slice(0, 10),
      proofUrl: "https://example.com/printing-proof",
      notes: "Printed panels and drafts.",
      createdAt: new Date().toISOString()
    });
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-normal text-coral">Judging pitch</p>
        <h1 className="mt-2 text-3xl font-black">Demo</h1>
        <p className="mt-3 max-w-3xl text-ink/70">
          Built with Stellar testnet payments and public transaction history, AmbagClear turns messy group expenses into a clear ledger of costs, balances, settlements, and proof.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={loadDemoData} className="inline-flex min-h-11 items-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-bold text-white">
          <DatabaseZap className="h-4 w-4" />
          Load thesis group demo
        </button>
        <Link href="/ledger" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-marine px-4 py-2 text-sm font-bold text-white">
          <Play className="h-4 w-4" />
          Open ledger
        </Link>
      </div>

      <section className="grid gap-4 md:grid-cols-2">
        <InfoCard title="Demo story" accent="gold">
          Three students are preparing for a thesis defense. Angelo pays 900 XLM testnet for food. Bea pays 300 XLM for printing. Carlo pays nothing upfront. AmbagClear calculates balances. Carlo connects Freighter and settles. The group ledger shows the settlement transaction link.
        </InfoCard>
        <InfoCard title="Track framing" accent="mint">
          Payments / Financial Inclusion: transparent peer-to-peer settlement for small group expenses, scoped to one strong working testnet flow.
        </InfoCard>
      </section>

      <section className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <h2 className="text-lg font-black">Suggested judge flow</h2>
        <ol className="mt-4 grid gap-3 text-sm leading-6 text-ink/75">
          <li>1. Load thesis group demo.</li>
          <li>2. Open Balances and show Carlo owes Angelo and Bea.</li>
          <li>3. Connect Carlo&apos;s funded Freighter testnet wallet on Settle.</li>
          <li>4. Submit the native XLM settlement payment.</li>
          <li>5. Open Ledger and verify the Stellar Expert transaction proof.</li>
        </ol>
      </section>
    </div>
  );
}
