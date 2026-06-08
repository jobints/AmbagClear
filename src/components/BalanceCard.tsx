"use client";

import { RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { formatXlm } from "@/lib/format";
import { getAccountBalances, shortenAddress } from "@/lib/stellar";
import CopyButton from "./CopyButton";

export default function BalanceCard({ publicKey }: { publicKey?: string }) {
  const [balance, setBalance] = useState<string>("");
  const [status, setStatus] = useState("Connect Freighter to load a testnet balance.");

  const loadBalance = useCallback(async () => {
    if (!publicKey) return;
    setStatus("Loading Horizon testnet balance...");
    try {
      const balances = await getAccountBalances(publicKey);
      const native = balances.find((item) => item.assetCode === "XLM");
      setBalance(native ? formatXlm(Number(native.balance)) : "0 XLM");
      setStatus("Balance loaded from Horizon testnet.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Could not load account balance.");
    }
  }, [publicKey]);

  useEffect(() => {
    void loadBalance();
  }, [loadBalance]);

  return (
    <section className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-ink/55">Wallet balance</p>
          <p className="mt-2 text-2xl font-black text-ink">{balance || "No wallet"}</p>
          <p className="mt-2 text-sm text-ink/65">{publicKey ? shortenAddress(publicKey) : status}</p>
        </div>
        <div className="flex gap-2">
          {publicKey ? <CopyButton value={publicKey} label="Copy wallet address" /> : null}
          <button
            type="button"
            onClick={loadBalance}
            disabled={!publicKey}
            title="Refresh balance"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-ink/15 bg-white text-ink transition hover:border-marine hover:text-marine disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RefreshCw className="h-4 w-4" />
            <span className="sr-only">Refresh balance</span>
          </button>
        </div>
      </div>
      <p className="mt-3 text-xs font-semibold text-coral">{status}</p>
    </section>
  );
}
