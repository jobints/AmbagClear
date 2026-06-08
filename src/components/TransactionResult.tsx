import { ExternalLink } from "lucide-react";
import { getStellarExpertTxUrl } from "@/lib/stellar";
import type { TransactionResult as TransactionResultType } from "@/lib/types";
import StatusBadge from "./StatusBadge";

export default function TransactionResult({ result }: { result: TransactionResultType }) {
  if (result.status === "idle") return null;

  const tone = result.status === "success" ? "ok" : result.status === "error" ? "warn" : "info";

  return (
    <div className="rounded-lg border border-ink/10 bg-white p-4">
      <div className="flex flex-wrap items-center gap-3">
        <StatusBadge label={result.status === "loading" ? "Submitting" : result.status} tone={tone} />
        <p className="text-sm text-ink/75">{result.message}</p>
      </div>
      {result.hash ? (
        <a
          href={getStellarExpertTxUrl(result.hash)}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-marine hover:underline"
        >
          View transaction proof <ExternalLink className="h-4 w-4" />
        </a>
      ) : null}
    </div>
  );
}
