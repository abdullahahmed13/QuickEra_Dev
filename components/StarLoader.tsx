"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function StarLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    setVisible(true);
    setFading(false);
    const fade = window.setTimeout(() => setFading(true), 480);
    const hide = window.setTimeout(() => setVisible(false), 780);
    return () => {
      window.clearTimeout(fade);
      window.clearTimeout(hide);
    };
  }, [pathname]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#1f1e1e] transition-opacity duration-300 ${fading ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <img
        src="/images/brand/star-roots.svg"
        alt=""
        width={148}
        height={148}
        className="h-20 w-20 animate-spin"
        style={{
          animationDuration: "2.4s",
          filter: "invert(1) drop-shadow(0 0 10px rgba(255,255,255,0.6))",
        }}
      />
    </div>
  );
}
