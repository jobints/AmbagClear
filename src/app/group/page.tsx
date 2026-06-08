"use client";

import { useEffect, useState } from "react";
import GroupForm from "@/components/GroupForm";
import MemberForm from "@/components/MemberForm";
import MemberList from "@/components/MemberList";
import { getMembers } from "@/lib/storage";
import type { Member } from "@/lib/types";

export default function GroupPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const refresh = () => setMembers(getMembers());

  useEffect(refresh, []);

  return (
    <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8">
      <div>
        <p className="text-sm font-bold uppercase tracking-normal text-coral">Testnet setup</p>
        <h1 className="mt-2 text-3xl font-black">Group and members</h1>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <GroupForm />
        <MemberForm onSaved={refresh} />
      </div>
      <MemberList members={members} onChanged={refresh} />
    </div>
  );
}
