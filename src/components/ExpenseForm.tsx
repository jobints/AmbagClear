"use client";

import { ReceiptText } from "lucide-react";
import { FormEvent, useState } from "react";
import { makeId } from "@/lib/format";
import { saveExpense } from "@/lib/storage";
import type { Member } from "@/lib/types";

export default function ExpenseForm({ members, onSaved }: { members: Member[]; onSaved?: () => void }) {
  const [splitAmong, setSplitAmong] = useState<string[]>([]);
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const amount = Number(data.get("amount"));
    const paidByMemberId = String(data.get("paidByMemberId") || "");
    setError("");

    if (members.length === 0) {
      setError("Add members before expenses.");
      return;
    }
    if (!paidByMemberId || splitAmong.length === 0 || amount <= 0) {
      setError("Choose a payer, positive amount, and at least one split member.");
      return;
    }

    saveExpense({
      id: makeId("expense"),
      title: String(data.get("title") || "").trim(),
      amount,
      paidByMemberId,
      splitAmongMemberIds: splitAmong,
      date: String(data.get("date") || new Date().toISOString().slice(0, 10)),
      proofUrl: String(data.get("proofUrl") || "").trim(),
      notes: String(data.get("notes") || "").trim(),
      createdAt: new Date().toISOString()
    });
    event.currentTarget.reset();
    setSplitAmong([]);
    onSaved?.();
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <h2 className="text-lg font-black">Add expense</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <input name="title" required className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine" placeholder="Expense title" />
        <input name="amount" required type="number" min="0" step="0.0000001" className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine" placeholder="Amount in XLM" />
        <select name="paidByMemberId" required className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine">
          <option value="">Paid by member</option>
          {members.map((member) => (
            <option key={member.id} value={member.id}>{member.name}</option>
          ))}
        </select>
        <input name="date" type="date" defaultValue={new Date().toISOString().slice(0, 10)} className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine" />
        <input name="proofUrl" className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine sm:col-span-2" placeholder="Receipt, photo, or chat proof URL" />
        <textarea name="notes" className="min-h-20 rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine sm:col-span-2" placeholder="Notes" />
      </div>
      <fieldset className="mt-4">
        <legend className="text-sm font-bold">Split among</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-3">
          {members.map((member) => (
            <label key={member.id} className="flex items-center gap-2 rounded-md border border-ink/10 px-3 py-2 text-sm">
              <input
                type="checkbox"
                checked={splitAmong.includes(member.id)}
                onChange={(event) =>
                  setSplitAmong((current) => event.target.checked ? [...current, member.id] : current.filter((id) => id !== member.id))
                }
              />
              {member.name}
            </label>
          ))}
        </div>
      </fieldset>
      {error ? <p className="mt-3 text-sm font-semibold text-coral">{error}</p> : null}
      <button type="submit" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-marine px-4 py-2 text-sm font-bold text-white">
        <ReceiptText className="h-4 w-4" />
        Save expense
      </button>
    </form>
  );
}
