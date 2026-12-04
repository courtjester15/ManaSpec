export const reconnectMessage = "Reconnect to ManaSpec and try again. Financial changes are saved only when connected.";

export function createOnlineAction(checkConnection, browserOnline) {
  let running = false;
  return async action => {
    if (running) throw new Error("Another online change is in progress.");
    running = true;
    try {
      if (!await checkConnection() || !browserOnline()) throw new Error(reconnectMessage);
      return await action();
    } finally {
      running = false;
    }
  };
}

export function hostedShellUrl(location) {
  if (!["http:", "https:"].includes(location.protocol)) return null;
  return new URL("./", location.href);
}

export async function canReachHost(base, browserOnline, fetchImpl = fetch) {
  if (!browserOnline()) return false;
  if (!base) return true;
  try {
    const response = await fetchImpl(new URL("app-shell.webmanifest", base), {
      cache: "no-store",
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(4000),
    });
    return response.ok && (await response.json()).name === "ManaSpec" && browserOnline();
  } catch {
    return false;
  }
}
