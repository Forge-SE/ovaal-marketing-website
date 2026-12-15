"use client";

import Script from "next/script";
import { useState } from "react";

const board = "bc835b31-558e-4788-91fb-26fc0e277bec";

// Rolio's embed script sizes the iframe to the board and keeps the page address
// in step with it. The board reports its height as soon as it loads, so the
// iframe is only added once the script is listening.
export function JobBoard() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Script src="https://app.getrolio.com/embed.js" strategy="afterInteractive" onReady={() => setReady(true)} />
      {ready ? (
        <iframe
          src={`https://app.getrolio.com/${board}?font=Bricolage+Grotesque&primary=B9E365&radius=4`}
          title="Open roles at Ovaal"
          allow="clipboard-write"
          className="block w-full border-0 bg-white"
          style={{ height: 400 }}
        />
      ) : (
        <div role="status" className="flex h-[400px] items-center justify-center bg-white font-subtext text-sm text-primary-foreground/55">Loading open roles…</div>
      )}
    </>
  );
}
