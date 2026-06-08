export type Group = {
  id: string;
  name: string;
  description: string;
  eventType: string;
  createdAt: string;
};

export type Member = {
  id: string;
  name: string;
  publicKey: string;
  note?: string;
  createdAt: string;
};

export type Expense = {
  id: string;
  title: string;
  amount: number;
  paidByMemberId: string;
  splitAmongMemberIds: string[];
  date: string;
  proofUrl?: string;
  notes?: string;
  createdAt: string;
};

export type SettlementStatus = "pending" | "submitted" | "confirmed" | "failed";

export type Settlement = {
  id: string;
  fromMemberId: string;
  toMemberId: string;
  fromPublicKey: string;
  toPublicKey: string;
  amount: number;
  transactionHash: string;
  status: SettlementStatus;
  createdAt: string;
};

export type MemberBalance = {
  memberId: string;
  memberName: string;
  publicKey: string;
  paid: number;
  share: number;
  settledPaid: number;
  settledReceived: number;
  net: number;
};

export type SuggestedSettlement = {
  fromMemberId: string;
  toMemberId: string;
  fromName: string;
  toName: string;
  fromPublicKey: string;
  toPublicKey: string;
  amount: number;
  isSettled: boolean;
  settlementTransactionHash?: string;
};

export type WalletState = {
  isInstalled: boolean;
  isConnected: boolean;
  publicKey?: string;
  error?: string;
};

export type TransactionResult = {
  status: "idle" | "loading" | "success" | "error";
  hash?: string;
  message?: string;
};
