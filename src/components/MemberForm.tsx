"use client";

import { UserPlus } from "lucide-react";
import { FormEvent, useState } from "react";
import { makeId } from "@/lib/format";
import { saveMember } from "@/lib/storage";
import { isValidPublicKey } from "@/lib/stellar";

export default function MemberForm({ onSaved }: { onSaved?: () => void }) {
  const [name, setName] = useState("");
  const [publicKey, setPublicKey] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!isValidPublicKey(publicKey.trim())) {
      setError("Enter a valid Stellar public key that starts with G.");
      return;
    }

    saveMember({
      id: makeId("member"),
      name: name.trim(),
      publicKey: publicKey.trim(),
      note: note.trim(),
      createdAt: new Date().toISOString()
    });
    setName("");
    setPublicKey("");
    setNote("");
    onSaved?.();
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <h2 className="text-lg font-black">Add member</h2>
      <div className="mt-4 grid gap-4">
        <input required value={name} onChange={(event) => setName(event.target.value)} className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine" placeholder="Member name" />
        <input required value={publicKey} onChange={(event) => setPublicKey(event.target.value)} className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine" placeholder="Stellar testnet public key" />
        <input value={note} onChange={(event) => setNote(event.target.value)} className="rounded-md border border-ink/15 px-3 py-2 outline-none focus:border-marine" placeholder="Optional note" />
      </div>
      {error ? <p className="mt-3 text-sm font-semibold text-coral">{error}</p> : null}
      <button type="submit" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-marine px-4 py-2 text-sm font-bold text-white">
        <UserPlus className="h-4 w-4" />
        Add member
      </button>
    </form>
  );
}
