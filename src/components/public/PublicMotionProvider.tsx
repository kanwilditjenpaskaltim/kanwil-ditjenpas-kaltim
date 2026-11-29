"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { ReactLenis, useLenis } from "lenis/react";
import type { LenisOptions } from "lenis";
import "lenis/dist/lenis.css";

const LENIS_OPTIONS: LenisOptions = {
  lerp: 0.11,
  smoothWheel: true,
  syncTouch: false,
  anchors: true,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
};

function LenisRouteSync() {
  const pathname = usePathname();
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    if (window.location.hash) return;
    lenis.scrollTo(0, { immediate: true });
  }, [pathname, lenis]);

  return null;
}

/**
 * Provider animasi (Motion) dan smooth scrolling (Lenis) khusus portal publik.
 * Terisolasi di `src/app/(public)/layout.tsx` agar CMS admin tetap ringan dan native scroll.
 */
export default function PublicMotionProvider({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={LENIS_OPTIONS}>
        <LenisRouteSync />
        {children}
      </ReactLenis>
    </MotionConfig>
  );
}
