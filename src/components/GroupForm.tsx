"use client";

import { Save } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { makeId } from "@/lib/format";
import { getGroup, saveGroup } from "@/lib/storage";
import type { Group } from "@/lib/types";

export default function GroupForm() {
  const [group, setGroup] = useState<Group>({
    id: "",
    name: "",
    description: "",
    eventType: "",
    createdAt: new Date().toISOString()
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const existing = getGroup();
    if (existing) setGroup(existing);
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveGroup({
      ...group,
      id: group.id || makeId("group"),
      createdAt: group.createdAt || new Date().toISOString()
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-ink/10 bg-white p-4 shadow-soft">
      <h2 className="text-lg font-black">Create group</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold">
          Group name
          <input
            required
            value={group.name}
            onChange={(event) => setGroup({ ...group, name: event.target.value })}
            className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-marine"
            placeholder="Thesis Overnight Expenses"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold">
          Event type
          <input
            required
            value={group.eventType}
            onChange={(event) => setGroup({ ...group, eventType: event.target.value })}
            className="rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-marine"
            placeholder="Thesis group"
          />
        </label>
        <label className="grid gap-2 text-sm font-bold sm:col-span-2">
          Description
          <textarea
            required
            value={group.description}
            onChange={(event) => setGroup({ ...group, description: event.target.value })}
            className="min-h-24 rounded-md border border-ink/15 px-3 py-2 font-normal outline-none focus:border-marine"
            placeholder="Track shared costs and Stellar testnet settlement proofs."
          />
        </label>
      </div>
      <button type="submit" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-md bg-marine px-4 py-2 text-sm font-bold text-white">
        <Save className="h-4 w-4" />
        {saved ? "Saved" : "Save group"}
      </button>
    </form>
  );
}
