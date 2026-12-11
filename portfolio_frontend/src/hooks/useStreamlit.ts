import { useCallback, useEffect, useState } from "react";

/**
 * Minimal implementation of the Streamlit Custom Components v1 message protocol
 * (what streamlit-component-lib does, without its Apache Arrow dependency).
 */
export type ContactResult = { id: string; ok: boolean; message: string } | null;

const post = (type: string, data: Record<string, unknown> = {}) =>
  window.parent.postMessage({ isStreamlitMessage: true, type, ...data }, "*");

function parentHeight() {
  try { return window.parent.innerHeight || window.innerHeight; } catch { return window.innerHeight || 900; }
}

export function useStreamlit() {
  const [args, setArgs] = useState<Record<string, unknown>>({});

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.data?.type === "streamlit:render") setArgs(e.data.args ?? {});
    };
    const fit = () => post("streamlit:setFrameHeight", { height: parentHeight() });
    window.addEventListener("message", onMessage);
    post("streamlit:componentReady", { apiVersion: 1 });
    fit();
    let parentWin: Window | null = null;
    try { parentWin = window.parent !== window ? window.parent : null; parentWin?.addEventListener("resize", fit); } catch { parentWin = null; }
    return () => {
      window.removeEventListener("message", onMessage);
      try { parentWin?.removeEventListener("resize", fit); } catch { /* cross-origin */ }
    };
  }, []);

  const send = useCallback((value: unknown) => post("streamlit:setComponentValue", { value, dataType: "json" }), []);
  return { contactResult: (args.contact_result ?? null) as ContactResult, send };
}
