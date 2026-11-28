import Image from "next/image";

// WhatsPro brand mark (dX in a chat bubble). The bubble interior is transparent,
// so render it on a light tile — the orange letters disappear on green/dark backgrounds.
export default function WhatsProLogo({ className = "h-8 w-auto", priority = false }) {
  return (
    <Image
      src="/whatspro-logo.png"
      alt="WhatsPro by digi1Xprt logo"
      width={684}
      height={754}
      priority={priority}
      className={className}
    />
  );
}
