import { getNetworkPassphrase } from "./stellar";

type FreighterResponse<T> = T | { error?: string; result?: T };

function unwrapFreighterResponse<T>(response: any): T {
  if (response && typeof response === "object" && "error" in response && response.error) {
    throw new Error(String(response.error));
  }
  if (response && typeof response === "object") {
    if ("address" in response) return response.address as T;
    if ("publicKey" in response) return response.publicKey as T;
    if ("result" in response) return response.result as T;
  }
  return response as T;
}

async function loadFreighter() {
  return import("@stellar/freighter-api");
}

export async function isFreighterInstalled(): Promise<boolean> {
  try {
    const freighter = await loadFreighter();
    if ("isConnected" in freighter && typeof freighter.isConnected === "function") {
      return Boolean(unwrapFreighterResponse(await freighter.isConnected()));
    }
    return typeof window !== "undefined" && Boolean(window);
  } catch {
    return false;
  }
}

export async function connectWallet(): Promise<string> {
  const freighter = await loadFreighter();
  if ("requestAccess" in freighter && typeof freighter.requestAccess === "function") {
    return unwrapFreighterResponse<string>(await freighter.requestAccess());
  }
  if ("requestConnection" in freighter && typeof freighter.requestConnection === "function") {
    await freighter.requestConnection({ appName: "AmbagClear" });
  }
  return getPublicKey();
}

export async function getPublicKey(): Promise<string> {
  const freighter = await loadFreighter();
  if ("getAddress" in freighter && typeof freighter.getAddress === "function") {
    return unwrapFreighterResponse<string>(await freighter.getAddress());
  }
  if ("getPublicKey" in freighter && typeof freighter.getPublicKey === "function") {
    return unwrapFreighterResponse<string>(await freighter.getPublicKey());
  }
  throw new Error("Freighter public key API is unavailable.");
}

export async function signTransactionXdr(xdr: string): Promise<string> {
  const freighter = await loadFreighter();
  if ("signTransaction" in freighter && typeof freighter.signTransaction === "function") {
    return unwrapFreighterResponse<string>(
      await freighter.signTransaction(xdr, {
        networkPassphrase: getNetworkPassphrase(),
        address: await getPublicKey()
      })
    );
  }
  throw new Error("Freighter signing API is unavailable.");
}
