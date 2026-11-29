"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionReveal } from "@/components/public/MotionPrimitives";

const UPT_LIST = [
  "Lapas Kelas IIA Samarinda",
  "Lapas Kelas IIB Balikpapan",
  "Lapas Kelas IIB Tenggarong",
  "Lapas Kelas IIB Bontang",
  "Lapas Kelas IIB Tanah Grogot",
  "Lapas Narkotika Kelas IIA Samarinda",
  "Rutan Kelas IIA Samarinda",
  "Rutan Kelas IIB Balikpapan",
  "Rutan Kelas IIB Sangatta",
  "Rutan Kelas IIB Tanjung Redeb",
  "Bapas Kelas II Samarinda",
  "Bapas Kelas II Balikpapan",
  "LPKA Kelas II Samarinda",
  "Rupbasan Kelas I Samarinda",
  "Rupbasan Kelas I Balikpapan",
  "Cabang Rutan Tanjung Selor",
];

export default function UPTSection() {
  return (
    <section
      id="upt"
      className="section-padding"
      style={{ backgroundColor: "#fff" }}
    >
      <div className="container">
        <div className="upt-grid">
          {/* Header */}
          <MotionReveal className="upt-header">
            <p className="section-label">Unit Pelaksana Teknis</p>
            <h2 className="section-title" style={{ color: "var(--color-primary-navy)" }}>
              Peta Wilayah Kerja
            </h2>
          </MotionReveal>

          <MotionReveal className="upt-text" delay={0.08}>
            <p className="body-text">
              Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur
              membawahi 16 Unit Pelaksana Teknis yang tersebar di seluruh wilayah
              Provinsi Kalimantan Timur. Unit-unit ini meliputi Lembaga
              Pemasyarakatan (Lapas), Rumah Tahanan Negara (Rutan), Balai
              Pemasyarakatan (Bapas), Lembaga Pembinaan Khusus Anak (LPKA), dan
              Rumah Penyimpanan Benda Sitaan Negara (Rupbasan).
            </p>
            <Link href="/upt" className="btn-gold">
              Lihat Selengkapnya &gt;
            </Link>

            {/* <div className="upt-list">
              <p className="upt-list-title">Unit pelaksana teknis wilayah</p>
              <div className="upt-list-grid">
                {UPT_LIST.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div> */}
          </MotionReveal>

          <MotionReveal
            className="upt-map"
            direction="up"
            distance={20}
            scale={0.97}
            delay={0.12}
          >
            <Image
              src="/assets/maps.png"
              alt="Peta Wilayah Kerja Kanwil Ditjenpas Kaltim"
              fill
              style={{
                objectFit: "cover",
                objectPosition: "center",
                transform: "scale(1.2)",
              }}
            />
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
