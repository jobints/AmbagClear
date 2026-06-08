import { formatXlm } from "@/lib/format";
import type { MemberBalance } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function BalanceSummary({ balances }: { balances: MemberBalance[] }) {
  if (balances.length === 0) {
    return <div className="rounded-lg border border-dashed border-ink/20 bg-white p-6 text-sm text-ink/60">Add members and expenses to calculate balances.</div>;
  }

  return (
    <div className="table-scroll rounded-lg border border-ink/10 bg-white shadow-soft">
      <table className="min-w-[760px] w-full text-left text-sm">
        <thead className="bg-mint/70">
          <tr>
            <th className="px-4 py-3">Member</th>
            <th className="px-4 py-3">Paid upfront</th>
            <th className="px-4 py-3">Share</th>
            <th className="px-4 py-3">Settled paid</th>
            <th className="px-4 py-3">Settled received</th>
            <th className="px-4 py-3">Remaining net</th>
          </tr>
        </thead>
        <tbody>
          {balances.map((balance) => (
            <tr key={balance.memberId} className="border-t border-ink/10">
              <td className="px-4 py-3 font-bold">{balance.memberName}</td>
              <td className="px-4 py-3">{formatXlm(balance.paid)}</td>
              <td className="px-4 py-3">{formatXlm(balance.share)}</td>
              <td className="px-4 py-3">{formatXlm(balance.settledPaid)}</td>
              <td className="px-4 py-3">{formatXlm(balance.settledReceived)}</td>
              <td className="px-4 py-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-black">{formatXlm(balance.net)}</span>
                  {balance.net > 0.0000001 ? <StatusBadge label="Receives" tone="ok" /> : balance.net < -0.0000001 ? <StatusBadge label="Pays" tone="warn" /> : <StatusBadge label="Clear" />}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
