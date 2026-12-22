"use client";

import { useEffect } from "react";
import { asset } from "@/lib/site";

// The kit's scripts (system, motion, layout, diagrams) change the DOM, so they load once React has
// hydrated the page: React never sees their changes and never undoes them.
const SCRIPTS = [
  "/assets/system.js",
  "/assets/motion/motion.js",
  "/assets/layout/layout.js",
  "/assets/diagrams/mount.js",
];

export default function KitScripts() {
  useEffect(() => {
    const w = window as unknown as { __kitLoaded?: boolean };
    if (w.__kitLoaded) return;
    w.__kitLoaded = true;
    for (const src of SCRIPTS) {
      const s = document.createElement("script");
      s.type = "module";
      s.src = asset(src);
      document.body.appendChild(s);
    }
  }, []);
  return null;
}
