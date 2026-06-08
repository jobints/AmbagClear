"use client";

import { PlugZap } from "lucide-react";
import { useEffect, useState } from "react";
import { connectWallet, isFreighterInstalled } from "@/lib/freighter";
import { shortenAddress } from "@/lib/stellar";
import type { WalletState } from "@/lib/types";
import CopyButton from "./CopyButton";
import StatusBadge from "./StatusBadge";

export default function WalletConnect({ onConnected }: { onConnected?: (publicKey: string) => void }) {
  const [wallet, setWallet] = useState<WalletState>({ isInstalled: false, isConnected: false });

  useEffect(() => {
    isFreighterInstalled()
      .then((isInstalled) => setWallet((current) => ({ ...current, isInstalled })))
      .catch(() => setWallet((current) => ({ ...current, isInstalled: false })));
  }, []);

  async function handleConnect() {
    setWallet((current) => ({ ...current, error: undefined }));
    try {
      const publicKey = await connectWallet();
      setWallet({ isInstalled: true, isConnected: true, publicKey });
      onConnected?.(publicKey);
    } catch (error) {
      setWallet((current) => ({
        ...current,
        error: error instanceof Error ? error.message : "Could not connect Freighter."
      }));
    }
  }

  return (
    <section className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-black">Freighter wallet</p>
            <StatusBadge label={wallet.isConnected ? "Connected" : "Testnet only"} tone={wallet.isConnected ? "ok" : "warn"} />
          </div>
          <p className="mt-2 text-sm text-ink/65">
            {wallet.publicKey ? shortenAddress(wallet.publicKey) : "Connect the wallet that owes a suggested settlement."}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {wallet.publicKey ? <CopyButton value={wallet.publicKey} label="Copy connected address" /> : null}
          <button
            type="button"
            onClick={handleConnect}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-marine px-4 py-2 text-sm font-bold text-white transition hover:bg-ink"
          >
            <PlugZap className="h-4 w-4" />
            {wallet.isConnected ? "Reconnect" : "Connect"}
          </button>
        </div>
      </div>
      {wallet.error ? <p className="mt-3 text-sm font-semibold text-coral">{wallet.error}</p> : null}
      {!wallet.isInstalled ? <p className="mt-3 text-sm text-ink/60">Install Freighter in Chrome and enable a funded Stellar testnet account.</p> : null}
    </section>
  );
}
