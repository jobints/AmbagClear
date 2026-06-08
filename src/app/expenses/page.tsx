"use client";

import { useEffect, useState } from "react";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseTable from "@/components/ExpenseTable";
import { getExpenses, getMembers } from "@/lib/storage";
import type { Expense, Member } from "@/lib/types";

export default function ExpensesPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);

  function refresh() {
    setMembers(getMembers());
    setExpenses(getExpenses());
  }

  useEffect(refresh, []);

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-normal text-coral">Proof-based expenses</p>
        <h1 className="mt-2 text-3xl font-black">Expenses</h1>
      </div>
      <ExpenseForm members={members} onSaved={refresh} />
      <ExpenseTable expenses={expenses} members={members} onChanged={refresh} />
    </div>
  );
}
