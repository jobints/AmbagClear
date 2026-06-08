import {
  Asset,
  Horizon,
  Keypair,
  Memo,
  Networks,
  Operation,
  TransactionBuilder
} from "@stellar/stellar-sdk";

const DEFAULT_HORIZON_URL = "https://horizon-testnet.stellar.org";
const STROOPS_PER_XLM = 10_000_000;

export function getNetworkPassphrase(): string {
  return Networks.TESTNET;
}

export function getServer(): Horizon.Server {
  return new Horizon.Server(process.env.NEXT_PUBLIC_STELLAR_HORIZON_URL || DEFAULT_HORIZON_URL);
}

export function isValidPublicKey(publicKey: string): boolean {
  try {
    return Keypair.fromPublicKey(publicKey).publicKey() === publicKey;
  } catch {
    return false;
  }
}

export function shortenAddress(publicKey: string): string {
  if (!publicKey) return "";
  if (publicKey.length <= 12) return publicKey;
  return `${publicKey.slice(0, 6)}...${publicKey.slice(-6)}`;
}

export function stroopsToXlm(stroops: string | number): number {
  return Number(stroops) / STROOPS_PER_XLM;
}

export function xlmToStroops(xlm: string | number): string {
  return Math.round(Number(xlm) * STROOPS_PER_XLM).toString();
}

export async function getAccountBalances(publicKey: string): Promise<Array<{ assetType: string; assetCode: string; balance: string }>> {
  const account = await getServer().loadAccount(publicKey);
  return account.balances.map((balance) => ({
    assetType: balance.asset_type,
    assetCode: "asset_code" in balance ? balance.asset_code : "XLM",
    balance: balance.balance
  }));
}

export async function createPaymentTransaction({
  sourcePublicKey,
  destinationPublicKey,
  amount,
  memoText = "AmbagClear settlement"
}: {
  sourcePublicKey: string;
  destinationPublicKey: string;
  amount: string | number;
  memoText?: string;
}): Promise<string> {
  const server = getServer();
  const sourceAccount = await server.loadAccount(sourcePublicKey);

  const transaction = new TransactionBuilder(sourceAccount, {
    fee: await server.fetchBaseFee().then(String),
    networkPassphrase: getNetworkPassphrase()
  })
    .addOperation(
      Operation.payment({
        destination: destinationPublicKey,
        asset: Asset.native(),
        amount: Number(amount).toFixed(7)
      })
    )
    .addMemo(Memo.text(memoText.slice(0, 28)))
    .setTimeout(180)
    .build();

  return transaction.toXDR();
}

export async function submitSignedTransaction(signedXdr: string): Promise<{ hash: string; successful: boolean }> {
  const transaction = TransactionBuilder.fromXDR(signedXdr, getNetworkPassphrase());
  const result = await getServer().submitTransaction(transaction);
  return {
    hash: result.hash,
    successful: result.successful
  };
}

export async function getAccountPayments(publicKey: string): Promise<Horizon.ServerApi.PaymentOperationRecord[]> {
  const response = await getServer().payments().forAccount(publicKey).order("desc").limit(20).call();
  return response.records.filter((record): record is Horizon.ServerApi.PaymentOperationRecord => record.type === "payment");
}

export function getStellarExpertTxUrl(hash: string): string {
  return `https://stellar.expert/explorer/testnet/tx/${hash}`;
}

export function getStellarExpertAccountUrl(publicKey: string): string {
  return `https://stellar.expert/explorer/testnet/account/${publicKey}`;
}
