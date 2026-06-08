"use client";

import { ExternalLink, Trash2 } from "lucide-react";
import { formatDate, formatXlm } from "@/lib/format";
import { deleteExpense } from "@/lib/storage";
import type { Expense, Member } from "@/lib/types";

export default function ExpenseTable({ expenses, members, onChanged }: { expenses: Expense[]; members: Member[]; onChanged?: () => void }) {
  const memberName = (id: string) => members.find((member) => member.id === id)?.name || "Unknown";

  if (expenses.length === 0) {
    return <div className="rounded-lg border border-dashed border-ink/20 bg-white p-6 text-sm text-ink/60">No expenses yet. Add one shared cost to start the ledger.</div>;
  }

  return (
    <div className="table-scroll rounded-lg border border-ink/10 bg-white shadow-soft">
      <table className="min-w-[780px] w-full text-left text-sm">
        <thead className="bg-mint/70 text-ink">
          <tr>
            <th className="px-4 py-3">Expense</th>
            <th className="px-4 py-3">Amount</th>
            <th className="px-4 py-3">Paid by</th>
            <th className="px-4 py-3">Split among</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Proof</th>
            <th className="px-4 py-3"></th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} className="border-t border-ink/10 align-top">
              <td className="px-4 py-3">
                <p className="font-bold">{expense.title}</p>
                {expense.notes ? <p className="mt-1 text-ink/60">{expense.notes}</p> : null}
              </td>
              <td className="px-4 py-3 font-bold">{formatXlm(expense.amount)}</td>
              <td className="px-4 py-3">{memberName(expense.paidByMemberId)}</td>
              <td className="px-4 py-3">{expense.splitAmongMemberIds.map(memberName).join(", ")}</td>
              <td className="px-4 py-3">{formatDate(expense.date)}</td>
              <td className="px-4 py-3">
                {expense.proofUrl ? (
                  <a href={expense.proofUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-marine hover:underline">
                    Open <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <span className="text-ink/45">None</span>
                )}
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  onClick={() => {
                    deleteExpense(expense.id);
                    onChanged?.();
                  }}
                  title="Delete expense"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-ink/15 text-ink hover:border-coral hover:text-coral"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="sr-only">Delete expense</span>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
