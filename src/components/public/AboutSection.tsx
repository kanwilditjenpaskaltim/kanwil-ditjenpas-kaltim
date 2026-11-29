"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionReveal } from "@/components/public/MotionPrimitives";

export default function AboutSection() {
  return (
    <section
      id="tentang"
      className="section-padding"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      <div className="container about-grid">
        {/* Header */}
        <MotionReveal className="about-header">
          <p className="section-label">Tentang Kami</p>
          <h2 className="section-title" style={{ color: "var(--color-primary-navy)" }}>
            Sejarah Kanwil Ditjenpas
            <br />
            Kaltim
          </h2>
        </MotionReveal>

        {/* Left Content */}
        <MotionReveal className="about-text" delay={0.08}>
          <p className="body-text">
            Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur
            merupakan instansi vertikal di daerah yang berada di bawah
            Direktorat Jenderal Pemasyarakatan yang merupakan bagian dari
            Kementerian Imigrasi dan Pemasyarakatan Republik Indonesia.
            Keberadaan kantor wilayah ini merupakan bagian dari upaya pemerintah
            dalam menyelenggarakan sistem pemasyarakatan yang efektif,
            terkoordinasi, dan sesuai dengan kebijakan nasional di bidang
            pemasyarakatan.
          </p>

          {/* <p className="body-text">
            Dalam menjalankan tugas dan fungsinya, Kantor Wilayah Direktorat
            Jenderal Pemasyarakatan Kalimantan Timur memiliki peran strategis
            dalam pembinaan, pengamanan, serta peningkatan kualitas pelayanan
            pemasyarakatan di wilayah Kalimantan Timur. Melalui berbagai program
            pembinaan dan pengawasan, kantor wilayah ini terus berupaya
            mewujudkan sistem pemasyarakatan yang humanis dan berkeadilan.
          </p> */}

          <Link href="/tentang" className="btn-gold">
            Lihat Selengkapnya &gt;
          </Link>
        </MotionReveal>

        {/* Right - Profil Card */}
        <MotionReveal
          className="about-card-wrapper"
          direction="up"
          distance={20}
          scale={0.97}
          delay={0.12}
        >
          <div className="about-card">
            <div className="about-card-logo">
              <Image
                src="/assets/kakanwil_3.webp"
                alt="Yan Rusmanto, Bc.IP, S.Sos., M.Si."
                width={1385}
                height={2048}
                style={{
                  objectFit: "contain",
                  objectPosition: "bottom center",
                  width: "auto",
                  height: "100%",
                  maxHeight: "100%",
                  display: "block",
                  transform: "translateY(3px) scale(1.12)",
                  transformOrigin: "bottom center",
                }}
              />
            </div>

            <div className="about-card-info">
              <h3>Yan Rusmanto, Bc.IP, S.Sos., M.Si.</h3>
              <p style={{ fontWeight: 700 }}>
                Kepala Kantor Wilayah
              </p>
              <p style={{ opacity: 0.9 }}>
                Direktorat Jenderal Pemasyarakatan <br />
                Kalimantan Timur
              </p>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
