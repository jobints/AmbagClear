"use client";

import { ExternalLink, Trash2 } from "lucide-react";
import { deleteMember } from "@/lib/storage";
import { getStellarExpertAccountUrl, shortenAddress } from "@/lib/stellar";
import type { Member } from "@/lib/types";
import CopyButton from "./CopyButton";

export default function MemberList({ members, onChanged }: { members: Member[]; onChanged?: () => void }) {
  if (members.length === 0) {
    return <div className="rounded-lg border border-dashed border-ink/20 bg-white p-6 text-sm text-ink/60">No members yet. Add the people who share the expenses.</div>;
  }

  return (
    <div className="grid gap-3">
      {members.map((member) => (
        <article key={member.id} className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="font-black">{member.name}</p>
              <p className="mt-1 text-sm text-ink/60">{shortenAddress(member.publicKey)}</p>
              {member.note ? <p className="mt-2 text-sm text-ink/70">{member.note}</p> : null}
              <a href={getStellarExpertAccountUrl(member.publicKey)} target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-1 text-sm font-bold text-marine hover:underline">
                Stellar Expert <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="flex gap-2">
              <CopyButton value={member.publicKey} label={`Copy ${member.name} wallet`} />
              <button
                type="button"
                onClick={() => {
                  deleteMember(member.id);
                  onChanged?.();
                }}
                title="Delete member"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-ink/15 bg-white text-ink transition hover:border-coral hover:text-coral"
              >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">Delete member</span>
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
