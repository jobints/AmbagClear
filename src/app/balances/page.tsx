"use client";

import { useEffect, useMemo, useState } from "react";
import BalanceSummary from "@/components/BalanceSummary";
import InfoCard from "@/components/InfoCard";
import SettlementList from "@/components/SettlementList";
import { formatXlm } from "@/lib/format";
import { getExpenses, getMembers, getSettlements } from "@/lib/storage";
import { calculateMemberBalances, calculateSuggestedSettlements, getTotalExpenses, getTotalSettled } from "@/lib/splitting";
import type { Expense, Member, Settlement } from "@/lib/types";

export default function BalancesPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [settlements, setSettlements] = useState<Settlement[]>([]);

  useEffect(() => {
    setMembers(getMembers());
    setExpenses(getExpenses());
    setSettlements(getSettlements());
  }, []);

  const balances = useMemo(() => calculateMemberBalances({ members, expenses, settlements }), [members, expenses, settlements]);
  const suggested = useMemo(() => calculateSuggestedSettlements(balances), [balances]);
  const outstanding = suggested.reduce((total, item) => total + item.amount, 0);

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-normal text-coral">Who owes whom</p>
        <h1 className="mt-2 text-3xl font-black">Balances</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <InfoCard title="Total expenses" value={formatXlm(getTotalExpenses(expenses))} />
        <InfoCard title="Total settled" value={formatXlm(getTotalSettled(settlements))} accent="gold" />
        <InfoCard title="Outstanding" value={formatXlm(outstanding)} accent="coral" />
      </div>
      <BalanceSummary balances={balances} />
      <SettlementList suggestedSettlements={suggested} settlements={settlements} />
    </div>
  );
}
