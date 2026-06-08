import type { Expense, Member, MemberBalance, Settlement, SuggestedSettlement } from "./types";

const EPSILON = 0.0000001;

export function roundXlmAmount(amount: number): number {
  return Math.round((amount + Number.EPSILON) * 10_000_000) / 10_000_000;
}

export function calculateExpenseShares(expense: Expense): Array<{ memberId: string; share: number }> {
  const participantCount = expense.splitAmongMemberIds.length;
  if (participantCount === 0 || expense.amount <= 0) return [];
  const share = roundXlmAmount(expense.amount / participantCount);
  return expense.splitAmongMemberIds.map((memberId) => ({ memberId, share }));
}

export function calculateMemberBalances({
  members,
  expenses,
  settlements
}: {
  members: Member[];
  expenses: Expense[];
  settlements: Settlement[];
}): MemberBalance[] {
  const byMember = new Map<string, MemberBalance>();

  members.forEach((member) => {
    byMember.set(member.id, {
      memberId: member.id,
      memberName: member.name,
      publicKey: member.publicKey,
      paid: 0,
      share: 0,
      settledPaid: 0,
      settledReceived: 0,
      net: 0
    });
  });

  expenses.forEach((expense) => {
    const payer = byMember.get(expense.paidByMemberId);
    if (payer) payer.paid = roundXlmAmount(payer.paid + expense.amount);

    calculateExpenseShares(expense).forEach(({ memberId, share }) => {
      const member = byMember.get(memberId);
      if (member) member.share = roundXlmAmount(member.share + share);
    });
  });

  settlements
    .filter((settlement) => settlement.status === "submitted" || settlement.status === "confirmed")
    .forEach((settlement) => {
      const sender = byMember.get(settlement.fromMemberId);
      const recipient = byMember.get(settlement.toMemberId);
      if (sender) sender.settledPaid = roundXlmAmount(sender.settledPaid + settlement.amount);
      if (recipient) recipient.settledReceived = roundXlmAmount(recipient.settledReceived + settlement.amount);
    });

  return Array.from(byMember.values()).map((member) => ({
    ...member,
    net: roundXlmAmount(member.paid - member.share - member.settledReceived + member.settledPaid)
  }));
}

export function calculateSuggestedSettlements(memberBalances: MemberBalance[]): SuggestedSettlement[] {
  const payers = memberBalances
    .filter((member) => member.net < -EPSILON)
    .map((member) => ({ ...member, remaining: roundXlmAmount(Math.abs(member.net)) }))
    .sort((a, b) => b.remaining - a.remaining);

  const receivers = memberBalances
    .filter((member) => member.net > EPSILON)
    .map((member) => ({ ...member, remaining: roundXlmAmount(member.net) }))
    .sort((a, b) => b.remaining - a.remaining);

  const settlements: SuggestedSettlement[] = [];
  let payerIndex = 0;
  let receiverIndex = 0;

  while (payerIndex < payers.length && receiverIndex < receivers.length) {
    const payer = payers[payerIndex];
    const receiver = receivers[receiverIndex];
    const amount = roundXlmAmount(Math.min(payer.remaining, receiver.remaining));

    if (amount > EPSILON) {
      settlements.push({
        fromMemberId: payer.memberId,
        toMemberId: receiver.memberId,
        fromName: payer.memberName,
        toName: receiver.memberName,
        fromPublicKey: payer.publicKey,
        toPublicKey: receiver.publicKey,
        amount,
        isSettled: false
      });
    }

    payer.remaining = roundXlmAmount(payer.remaining - amount);
    receiver.remaining = roundXlmAmount(receiver.remaining - amount);

    if (payer.remaining <= EPSILON) payerIndex += 1;
    if (receiver.remaining <= EPSILON) receiverIndex += 1;
  }

  return settlements;
}

export function getTotalExpenses(expenses: Expense[]): number {
  return roundXlmAmount(expenses.reduce((total, expense) => total + expense.amount, 0));
}

export function getTotalSettled(settlements: Settlement[]): number {
  return roundXlmAmount(
    settlements
      .filter((settlement) => settlement.status === "submitted" || settlement.status === "confirmed")
      .reduce((total, settlement) => total + settlement.amount, 0)
  );
}

export function getOutstandingAmount(settlements: Settlement[]): number {
  return roundXlmAmount(
    settlements
      .filter((settlement) => settlement.status === "pending" || settlement.status === "failed")
      .reduce((total, settlement) => total + settlement.amount, 0)
  );
}
