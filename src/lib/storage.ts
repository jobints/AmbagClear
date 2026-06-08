import type { Expense, Group, Member, Settlement } from "./types";

const keys = {
  group: "ambagclear.group",
  members: "ambagclear.members",
  expenses: "ambagclear.expenses",
  settlements: "ambagclear.settlements"
};

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!canUseStorage()) return fallback;
  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
  window.dispatchEvent(new Event("ambagclear:storage"));
}

export function getGroup(): Group | null {
  return readJson<Group | null>(keys.group, null);
}

export function saveGroup(group: Group): void {
  writeJson(keys.group, group);
}

export function getMembers(): Member[] {
  return readJson<Member[]>(keys.members, []);
}

export function saveMember(member: Member): void {
  const members = getMembers();
  writeJson(keys.members, [...members.filter((item) => item.id !== member.id), member]);
}

export function deleteMember(memberId: string): void {
  writeJson(
    keys.members,
    getMembers().filter((member) => member.id !== memberId)
  );
}

export function getExpenses(): Expense[] {
  return readJson<Expense[]>(keys.expenses, []);
}

export function saveExpense(expense: Expense): void {
  const expenses = getExpenses();
  writeJson(keys.expenses, [...expenses.filter((item) => item.id !== expense.id), expense]);
}

export function deleteExpense(expenseId: string): void {
  writeJson(
    keys.expenses,
    getExpenses().filter((expense) => expense.id !== expenseId)
  );
}

export function getSettlements(): Settlement[] {
  return readJson<Settlement[]>(keys.settlements, []);
}

export function saveSettlement(settlement: Settlement): void {
  const settlements = getSettlements();
  writeJson(keys.settlements, [...settlements.filter((item) => item.id !== settlement.id), settlement]);
}

export function deleteSettlement(settlementId: string): void {
  writeJson(
    keys.settlements,
    getSettlements().filter((settlement) => settlement.id !== settlementId)
  );
}

export function clearDemoData(): void {
  if (!canUseStorage()) return;
  Object.values(keys).forEach((key) => window.localStorage.removeItem(key));
  window.dispatchEvent(new Event("ambagclear:storage"));
}
