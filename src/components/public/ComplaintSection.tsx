"use client";

import Image from "next/image";
import {
  MotionReveal,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/public/MotionPrimitives";

export default function ComplaintSection() {
  return (
    <section
      id="informasi"
      className="section-padding"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="container">
        <MotionReveal style={{ textAlign: "center", marginBottom: "48px" }}>
          <p className="section-label" style={{ fontStyle: "italic", textAlign: "center" }}>
            Layanan Pengaduan
          </p>
          <h2 className="section-title" style={{ color: "var(--color-primary-navy)", textAlign: "center" }}>
            Layanan Pengaduan
          </h2>
        </MotionReveal>

        <MotionStagger className="complaint-grid">
          <MotionStaggerItem>
            <a
              href="https://lapor.go.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="complaint-card-link"
            >
              <div className="complaint-card">
                <Image
                  src="/assets/logo_lapor.png"
                  alt="LAPOR!"
                  width={180}
                  height={54}
                  style={{ objectFit: "contain", height: "auto" }}
                />
                <p className="complaint-card-text">
                  Layanan Aspirasi dan
                  <br />
                  Pengaduan Online Rakyat
                </p>
              </div>
            </a>
          </MotionStaggerItem>

          <MotionStaggerItem>
            <a
              href="https://wbs.kemenimipas.go.id/aduan/create"
              target="_blank"
              rel="noopener noreferrer"
              className="complaint-card-link"
            >
              <div className="complaint-card">
                <Image
                  src="/assets/logo_wbs.png"
                  alt="WBS - Whistleblowing System"
                  width={90}
                  height={77}
                  style={{ objectFit: "contain", height: "auto" }}
                />
                <p className="complaint-card-text">
                  Whistleblowing System
                  <br />
                  Kemenimipas
                </p>
              </div>
            </a>
          </MotionStaggerItem>

          <MotionStaggerItem>
            <a
              href="https://wa.me/6285355000359"
              target="_blank"
              rel="noopener noreferrer"
              className="complaint-card-link"
            >
              <div className="complaint-card">
                <Image
                  src="/assets/logo_wa.png"
                  alt="WhatsApp"
                  width={80}
                  height={80}
                  style={{ objectFit: "contain", height: "auto" }}
                />
                <p className="complaint-card-text">
                  WhatsApp Pengaduan
                  <br />
                  Kanwil Ditjenpas Kaltim
                </p>
              </div>
            </a>
          </MotionStaggerItem>
        </MotionStagger>
      </div>
    </section>
  );
}
