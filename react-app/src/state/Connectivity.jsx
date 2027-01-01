import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { canReachHost, createOnlineAction, hostedShellUrl } from "../services/connectivity.js";

const browserOnline = () => globalThis.navigator?.onLine !== false;
const defaultState = {
  offline: false,
  checking: false,
  shell: "unavailable",
  checkConnection: async () => true,
  runOnline: async action => action(),
};
const ConnectivityContext = createContext(defaultState);

export function ConnectivityProvider({ children, hosted }) {
  const [base] = useState(() => hosted ? hostedShellUrl(window.location) : null);
  const [offline, setOffline] = useState(() => !browserOnline());
  const [checking, setChecking] = useState(false);
  const [shell, setShell] = useState(base && "serviceWorker" in navigator ? "preparing" : "unavailable");
  const pending = useRef(null);

  const checkConnection = useCallback(() => {
    if (pending.current) return pending.current;
    setChecking(true);
    pending.current = canReachHost(base, browserOnline).then(reachable => {
      setOffline(!reachable);
      return reachable;
    }).finally(() => {
      pending.current = null;
      setChecking(false);
    });
    return pending.current;
  }, [base]);

  const runOnline = useMemo(() => createOnlineAction(checkConnection, browserOnline), [checkConnection]);

  useEffect(() => {
    const online = () => { void checkConnection(); };
    const disconnected = () => setOffline(true);
    online();
    window.addEventListener("online", online);
    window.addEventListener("offline", disconnected);
    window.addEventListener("focus", online);
    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("offline", disconnected);
      window.removeEventListener("focus", online);
    };
  }, [checkConnection]);

  useEffect(() => {
    if (!base || !("serviceWorker" in navigator)) return undefined;
    const workers = navigator.serviceWorker;
    let watching = true;
    let registration;
    let installing;
    const inspect = () => {
      if (registration?.waiting) setShell("update");
      else if (installing?.state === "redundant") setShell(registration?.active ? "ready" : "unavailable");
      else if (registration?.active && workers.controller?.scriptURL === new URL("offline-worker.js", base).href) setShell("ready");
    };
    const watchInstall = () => {
      installing?.removeEventListener("statechange", inspect);
      installing = registration.installing;
      installing?.addEventListener("statechange", inspect);
      inspect();
    };
    workers.addEventListener("controllerchange", inspect);
    workers.register(new URL("offline-worker.js", base), { updateViaCache: "none" }).then(result => {
      if (!watching) return;
      registration = result;
      registration.addEventListener("updatefound", watchInstall);
      watchInstall();
    }).catch(() => { if (watching) setShell("unavailable"); });

    return () => {
      watching = false;
      workers.removeEventListener("controllerchange", inspect);
      registration?.removeEventListener("updatefound", watchInstall);
      installing?.removeEventListener("statechange", inspect);
    };
  }, [base]);

  return <ConnectivityContext.Provider value={{ offline, checking, shell, checkConnection, runOnline }}>
    {children}
  </ConnectivityContext.Provider>;
}

export function useConnectivity() {
  return useContext(ConnectivityContext);
}
