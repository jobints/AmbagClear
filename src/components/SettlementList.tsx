import { ExternalLink } from "lucide-react";
import { formatXlm } from "@/lib/format";
import { getStellarExpertTxUrl, shortenAddress } from "@/lib/stellar";
import type { Settlement, SuggestedSettlement } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function SettlementList({
  suggestedSettlements,
  settlements = []
}: {
  suggestedSettlements: SuggestedSettlement[];
  settlements?: Settlement[];
}) {
  return (
    <div className="grid gap-4">
      <section className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <h2 className="text-lg font-black">Suggested settlements</h2>
        <div className="mt-4 grid gap-3">
          {suggestedSettlements.length === 0 ? (
            <p className="text-sm text-ink/60">No outstanding settlement suggestions.</p>
          ) : (
            suggestedSettlements.map((settlement) => (
              <article key={`${settlement.fromMemberId}-${settlement.toMemberId}-${settlement.amount}`} className="rounded-md border border-ink/10 p-3">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-bold">
                    {settlement.fromName} pays {settlement.toName}
                  </p>
                  <p className="text-xl font-black text-marine">{formatXlm(settlement.amount)}</p>
                </div>
                <p className="mt-2 text-xs text-ink/55">
                  {shortenAddress(settlement.fromPublicKey)} to {shortenAddress(settlement.toPublicKey)}
                </p>
              </article>
            ))
          )}
        </div>
      </section>

      <section className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
        <h2 className="text-lg font-black">Settlement transaction history</h2>
        <div className="mt-4 grid gap-3">
          {settlements.length === 0 ? (
            <p className="text-sm text-ink/60">No Stellar testnet settlements saved yet.</p>
          ) : (
            settlements.map((settlement) => (
              <article key={settlement.id} className="rounded-md border border-ink/10 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-bold">{formatXlm(settlement.amount)}</p>
                  <StatusBadge label={settlement.status} tone={settlement.status === "failed" ? "warn" : "ok"} />
                </div>
                <p className="mt-2 break-all text-xs text-ink/55">{settlement.transactionHash}</p>
                <a href={getStellarExpertTxUrl(settlement.transactionHash)} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-marine hover:underline">
                  Verify on Stellar Expert <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
