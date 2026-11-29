"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { MOTION_EASE } from "@/components/public/MotionPrimitives";

const SLIDES: string[] = [
  "/assets/banner_1.webp",
  "/assets/banner_2.webp",
  "/assets/banner_3.webp",
];
const SLIDE_DURATION = 5000;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 110]);

  const startTimer = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, SLIDE_DURATION);
  }, []);

  useEffect(() => {
    startTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTimer]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    startTimer();
  };

  return (
    <section
      id="beranda"
      ref={sectionRef}
      className="hero-section"
    >
      <motion.div
        style={{
          y: parallaxY,
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        {SLIDES.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide ${currentSlide === i ? "hero-slide-active" : ""}`}
          >
            <Image
              src={slide}
              alt={`Banner ${i + 1}`}
              fill
              priority={i === 0}
              className="hero-slide-img"
              style={{
                objectFit: "cover",
                objectPosition: "center",
                transform: "scale(1.1)",
              }}
            />
          </div>
        ))}
      </motion.div>

      <div className="hero-overlay" aria-hidden="true" />

      <div className="hero-content">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="hero-greeting"
        >
          Halo, Selamat datang
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: MOTION_EASE }}
          className="hero-title"
        >
          KANTOR WILAYAH
          <br />
          DIREKTORAT JENDERAL PEMASYARAKATAN
          <br />
          KALIMANTAN TIMUR
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: MOTION_EASE }}
          className="hero-tagline"
        >
          Bergerak PRIMA, Pelayanan Luar Biasa
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: MOTION_EASE }}
          className="hero-cta-row"
        >
          <Link
            href="/upt"
            className="hero-btn-primary"
          >
            Wilayah Kerja
          </Link>
          <Link
            href="/informasi"
            className="hero-btn-outline"
          >
            Info Layanan
          </Link>
        </motion.div>
      </div>

      <div className="hero-indicators">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            aria-label={`Slide ${i + 1}`}
            aria-current={currentSlide === i ? "true" : undefined}
            className={`hero-indicator ${currentSlide === i ? "hero-indicator-active" : ""}`}
          />
        ))}
      </div>

      <div className="hero-bottom-fade" aria-hidden="true" />
    </section>
  );
}
