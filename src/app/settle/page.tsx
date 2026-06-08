"use client";

import { useEffect, useMemo, useState } from "react";
import BalanceCard from "@/components/BalanceCard";
import SettlementPaymentForm from "@/components/SettlementPaymentForm";
import WalletConnect from "@/components/WalletConnect";
import { getExpenses, getMembers, getSettlements } from "@/lib/storage";
import { calculateMemberBalances, calculateSuggestedSettlements } from "@/lib/splitting";
import type { Expense, Member, Settlement } from "@/lib/types";

export default function SettlePage() {
  const [connectedPublicKey, setConnectedPublicKey] = useState<string>();
  const [members, setMembers] = useState<Member[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [settlements, setSettlements] = useState<Settlement[]>([]);

  function refresh() {
    setMembers(getMembers());
    setExpenses(getExpenses());
    setSettlements(getSettlements());
  }

  useEffect(refresh, []);

  const balances = useMemo(() => calculateMemberBalances({ members, expenses, settlements }), [members, expenses, settlements]);
  const suggested = useMemo(() => calculateSuggestedSettlements(balances), [balances]);

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-normal text-coral">Native XLM testnet</p>
        <h1 className="mt-2 text-3xl font-black">Settle</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-6">
          <WalletConnect onConnected={setConnectedPublicKey} />
          <BalanceCard publicKey={connectedPublicKey} />
        </div>
        <SettlementPaymentForm connectedPublicKey={connectedPublicKey} settlements={suggested} onSettled={refresh} />
      </div>
    </div>
  );
}
