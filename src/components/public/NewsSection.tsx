"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MotionReveal,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/public/MotionPrimitives";
import { NewsData } from "@/data/berita/NewsData";

const HOME_NEWS = NewsData.filter((item) => item.status === "published").slice(0, 3);

export default function NewsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollNews = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const card = scrollRef.current.querySelector(".news-card") as HTMLElement;
    if (!card) return;
    const scrollAmount = card.offsetWidth + 16; // card width + gap
    scrollRef.current.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="berita"
      className="section-padding"
      style={{
        position: "relative",
        backgroundColor: "#082D4B",
        overflow: "hidden",
      }}
    >
      {/* Dotted pattern background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
          zIndex: 0,
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Header */}
        <MotionReveal style={{ marginBottom: "48px" }}>
          <p className="news-section-label">
            Berita
          </p>
          <h2 className="section-title" style={{ color: "#fff" }}>
            Kegiatan Kantor Wilayah
          </h2>
        </MotionReveal>

        <MotionStagger className="news-grid" ref={scrollRef}>
          {HOME_NEWS.map((news) => (
            <MotionStaggerItem key={news.slug || news.id} className="news-card">
              <article style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <div className="news-card-img">
                  <Image
                    src={news.thumb_image || "/assets/-.jpeg"}
                    alt={news.title}
                    width={640}
                    height={360}
                    className="news-card-photo"
                  />
                </div>

                <div className="news-card-content">
                  <span className="news-date-badge">{news.date}</span>
                  <h3 className="news-card-title">{news.title}</h3>
                  <p className="news-card-excerpt">{news.excerpt}</p>
                  <Link href={news.slug ? `/berita/${news.slug}` : "/berita"} className="btn-gold-sm">
                    Lihat Selengkapnya &gt;
                  </Link>
                </div>
              </article>
            </MotionStaggerItem>
          ))}
        </MotionStagger>

        {/* Navigation Buttons (visible on tablet/mobile) */}
        <div className="news-nav-buttons">
          <button
            className="news-nav-btn"
            onClick={() => scrollNews("left")}
            aria-label="Sebelumnya"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            className="news-nav-btn"
            onClick={() => scrollNews("right")}
            aria-label="Selanjutnya"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 6 15 12 9 18" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
