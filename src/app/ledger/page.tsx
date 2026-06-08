"use client";

import { useEffect, useMemo, useState } from "react";
import BalanceSummary from "@/components/BalanceSummary";
import ExpenseTable from "@/components/ExpenseTable";
import InfoCard from "@/components/InfoCard";
import MemberList from "@/components/MemberList";
import SettlementList from "@/components/SettlementList";
import StatusBadge from "@/components/StatusBadge";
import { formatDate, formatXlm } from "@/lib/format";
import { getExpenses, getGroup, getMembers, getSettlements } from "@/lib/storage";
import { calculateMemberBalances, calculateSuggestedSettlements, getTotalExpenses, getTotalSettled } from "@/lib/splitting";
import type { Expense, Group, Member, Settlement } from "@/lib/types";

export default function LedgerPage() {
  const [group, setGroup] = useState<Group | null>(null);
  const [members, setMembers] = useState<Member[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [settlements, setSettlements] = useState<Settlement[]>([]);

  function refresh() {
    setGroup(getGroup());
    setMembers(getMembers());
    setExpenses(getExpenses());
    setSettlements(getSettlements());
  }

  useEffect(refresh, []);

  const balances = useMemo(() => calculateMemberBalances({ members, expenses, settlements }), [members, expenses, settlements]);
  const suggested = useMemo(() => calculateSuggestedSettlements(balances), [balances]);
  const outstanding = suggested.reduce((total, item) => total + item.amount, 0);

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-normal text-coral">Public group ledger</p>
          <h1 className="mt-2 text-3xl font-black">{group?.name || "No group yet"}</h1>
          <p className="mt-2 max-w-2xl text-ink/70">{group?.description || "Create a group, add expenses, then use this page as the judge-facing ledger."}</p>
        </div>
        <StatusBadge label="Stellar testnet only" tone="warn" />
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <InfoCard title="Event" value={group?.eventType || "Not set"} />
        <InfoCard title="Created" value={group ? formatDate(group.createdAt) : "Not set"} accent="gold" />
        <InfoCard title="Total expenses" value={formatXlm(getTotalExpenses(expenses))} />
        <InfoCard title="Outstanding" value={formatXlm(outstanding)} accent="coral" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <InfoCard title="Total settled" value={formatXlm(getTotalSettled(settlements))} accent="mint" />
        <InfoCard title="Ledger proof" accent="marine">
          Saved settlements include Stellar transaction hashes and Stellar Expert testnet links. If memo filtering is not needed for the demo, the transaction hash is the source of truth.
        </InfoCard>
      </div>

      <section>
        <h2 className="mb-3 text-xl font-black">Members</h2>
        <MemberList members={members} onChanged={refresh} />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-black">Expenses and proofs</h2>
        <ExpenseTable expenses={expenses} members={members} onChanged={refresh} />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-black">Balance summary</h2>
        <BalanceSummary balances={balances} />
      </section>
      <SettlementList suggestedSettlements={suggested} settlements={settlements} />
    </div>
  );
}
