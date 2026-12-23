import { useEffect, useRef } from "react";

export const TURNSTILE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY || "";
const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let loading;
function loadScript() {
  loading ||= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SRC;
    s.async = true;
    s.onload = resolve;
    s.onerror = () => {
      loading = null;
      s.remove();
      reject();
    };
    document.head.appendChild(s);
  });
  return loading;
}

/** Cloudflare's bot check. Renders nothing until VITE_TURNSTILE_SITE_KEY is set. */
export function Turnstile({ onToken, className }) {
  const box = useRef(null);
  useEffect(() => {
    if (!TURNSTILE_KEY) return;
    let id;
    let alive = true;
    loadScript().then(
      () => {
        if (!alive) return;
        id = window.turnstile.render(box.current, {
          sitekey: TURNSTILE_KEY,
          theme: "dark",
          callback: onToken,
          "expired-callback": () => onToken(""),
          "error-callback": () => onToken(""),
        });
      },
      () => {}
    );
    return () => {
      alive = false;
      onToken(""); // each token works once
      if (id !== undefined) window.turnstile.remove(id);
    };
  }, [onToken]);
  return TURNSTILE_KEY ? <div ref={box} className={className} style={{ minHeight: 65 }} /> : null;
}
