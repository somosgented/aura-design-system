"use client";

import { useEffect } from "react";
import { AppProgressBar as ProgressBar } from "next-nprogress-bar";

export default function Nprogress() {
  useEffect(() => {
    const marker = document.createComment("nprogress-init");
    document.body.appendChild(marker);
    marker.remove();
  }, []);

  return (
    <ProgressBar
      height="3px"
      color="var(--aura-loader, var(--accent-9))"
      options={{ showSpinner: false }}
      shallowRouting
    />
  );
}
