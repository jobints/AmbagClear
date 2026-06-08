"use client";

import { Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { makeId } from "@/lib/format";
import { signTransactionXdr } from "@/lib/freighter";
import { saveSettlement } from "@/lib/storage";
import { createPaymentTransaction, submitSignedTransaction } from "@/lib/stellar";
import type { SuggestedSettlement, TransactionResult } from "@/lib/types";
import TransactionResultView from "./TransactionResult";

export default function SettlementPaymentForm({
  connectedPublicKey,
  settlements,
  onSettled
}: {
  connectedPublicKey?: string;
  settlements: SuggestedSettlement[];
  onSettled?: () => void;
}) {
  const payableSettlements = useMemo(
    () => settlements.filter((settlement) => !connectedPublicKey || settlement.fromPublicKey === connectedPublicKey),
    [connectedPublicKey, settlements]
  );
  const [selectedKey, setSelectedKey] = useState("");
  const [result, setResult] = useState<TransactionResult>({ status: "idle" });

  const selected = payableSettlements.find((settlement) => keyForSettlement(settlement) === selectedKey);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!connectedPublicKey || !selected) {
      setResult({ status: "error", message: "Connect the wallet that owes this settlement." });
      return;
    }
    if (selected.fromPublicKey !== connectedPublicKey) {
      setResult({ status: "error", message: "Connected wallet must match the paying member." });
      return;
    }

    setResult({ status: "loading", message: "Creating, signing, and submitting a Stellar testnet payment..." });
    try {
      const xdr = await createPaymentTransaction({
        sourcePublicKey: selected.fromPublicKey,
        destinationPublicKey: selected.toPublicKey,
        amount: selected.amount,
        memoText: "AmbagClear settlement"
      });
      const signedXdr = await signTransactionXdr(xdr);
      const submitted = await submitSignedTransaction(signedXdr);
      saveSettlement({
        id: makeId("settlement"),
        fromMemberId: selected.fromMemberId,
        toMemberId: selected.toMemberId,
        fromPublicKey: selected.fromPublicKey,
        toPublicKey: selected.toPublicKey,
        amount: selected.amount,
        transactionHash: submitted.hash,
        status: submitted.successful ? "submitted" : "failed",
        createdAt: new Date().toISOString()
      });
      setResult({ status: "success", hash: submitted.hash, message: "Settlement saved with public Stellar proof." });
      setSelectedKey("");
      onSettled?.();
    } catch (error) {
      setResult({ status: "error", message: error instanceof Error ? error.message : "Payment failed." });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <h2 className="text-lg font-black">Settle with Freighter</h2>
      <p className="mt-2 text-sm text-ink/65">Native XLM on Stellar testnet only. No secret keys, custody, or mainnet payments.</p>
      <select
        value={selectedKey}
        onChange={(event) => setSelectedKey(event.target.value)}
        className="mt-4 w-full rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine"
      >
        <option value="">Choose a suggested settlement</option>
        {payableSettlements.map((settlement) => (
          <option key={keyForSettlement(settlement)} value={keyForSettlement(settlement)}>
            {settlement.fromName} pays {settlement.toName} - {settlement.amount} XLM
          </option>
        ))}
      </select>
      <button type="submit" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-coral px-4 py-2 text-sm font-bold text-white">
        <Send className="h-4 w-4" />
        Submit testnet payment
      </button>
      <div className="mt-4">
        <TransactionResultView result={result} />
      </div>
    </form>
  );
}

function keyForSettlement(settlement: SuggestedSettlement): string {
  return `${settlement.fromMemberId}:${settlement.toMemberId}:${settlement.amount}`;
}
