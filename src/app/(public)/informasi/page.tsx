"use client";

import { useState } from "react";
import Image from "next/image";
import { MessageSquareWarning, FileText, Activity, ShieldCheck, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  MOTION_EASE,
  MotionReveal,
  MotionStagger,
  MotionStaggerItem,
} from "@/components/public/MotionPrimitives";

export default function InformasiPage() {
  const [activeTab, setActiveTab] = useState("maklumat");

  const tabs = [
    { id: "maklumat", label: "Maklumat Pelayanan", icon: ShieldCheck },
    { id: "standar", label: "Standar Pelayanan", icon: FileText },
    { id: "kinerja", label: "Laporan Kinerja", icon: Activity },
  ];

  return (
    <main className="min-h-screen bg-[#F7F9FC] pb-24">
      {/* Hero Header */}
      <section className="relative pt-28 pb-12 sm:pt-36 sm:pb-16 md:pt-40 md:pb-20 bg-[#00223D] overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="container relative z-10 text-center">
          <div className="w-14 h-14 md:w-16 md:h-16 bg-[#E8C84A] rounded-2xl mx-auto flex items-center justify-center mb-5 md:mb-6 shadow-lg">
            <MessageSquareWarning size={32} className="text-[#00223D]" />
          </div>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 md:mb-6">
            Layanan Publik & Pengaduan
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
            Kami berkomitmen memberikan pelayanan terbaik dan transparan. Sampaikan aspirasi, permintaan informasi, atau pengaduan Anda melalui kanal resmi yang tersedia.
          </p>
        </div>
      </section>

      <div className="container mt-8 space-y-12 md:mt-12 md:space-y-20">
        {/* Kanal Layanan */}
        <section>
          <MotionReveal className="text-center mb-8 md:mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-[#00223D]">Kanal Layanan Pengaduan</h2>
            <div className="w-16 h-1 bg-[#E8C84A] mx-auto mt-3 md:mt-4 rounded-full" />
          </MotionReveal>

          <MotionStagger className="grid md:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
            <MotionStaggerItem>
              <a href="#" className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100 flex flex-col items-center justify-center gap-4 md:gap-6 group h-full">
                <div className="h-16 md:h-20 flex items-center justify-center">
                  <Image src="/assets/logo_lapor.png" alt="LAPOR" className="h-12 md:h-14 w-auto object-contain group-hover:scale-105 transition-transform" width={180} height={54} />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-[#00223D] mb-1">SP4N LAPOR!</h3>
                  <p className="text-sm text-gray-500">Layanan Aspirasi dan Pengaduan Online Rakyat</p>
                </div>
              </a>
            </MotionStaggerItem>
            <MotionStaggerItem>
              <a href="#" className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100 flex flex-col items-center justify-center gap-4 md:gap-6 group h-full">
                <div className="h-16 md:h-20 flex items-center justify-center">
                  <Image src="/assets/logo_wbs.png" alt="WBS" className="h-16 md:h-20 w-auto object-contain group-hover:scale-105 transition-transform" width={90} height={77} />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-[#00223D] mb-1">Whistleblowing System</h3>
                  <p className="text-sm text-gray-500">Pelaporan pelanggaran Kemenimipas</p>
                </div>
              </a>
            </MotionStaggerItem>
            <MotionStaggerItem>
              <a href="#" className="bg-white p-5 sm:p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all border border-gray-100 flex flex-col items-center justify-center gap-4 md:gap-6 group h-full">
                <div className="h-16 md:h-20 flex items-center justify-center">
                  <Image src="/assets/logo_wa.png" alt="WhatsApp" className="h-14 md:h-16 w-auto object-contain group-hover:scale-105 transition-transform" width={80} height={80} />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-[#00223D] mb-1">WhatsApp Pengaduan</h3>
                  <p className="text-sm text-gray-500">Layanan chat interaktif Kanwil Kaltim</p>
                </div>
              </a>
            </MotionStaggerItem>
          </MotionStagger>
        </section>

        {/* Tabbed Info Section */}
        <MotionReveal>
          <section className="max-w-5xl mx-auto bg-white rounded-2xl md:rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
            <div className="flex flex-col md:flex-row border-b border-gray-100">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative flex-1 py-3.5 px-4 md:py-5 md:px-6 text-sm md:text-base font-semibold flex items-center justify-center gap-2 transition-colors ${isActive ? "bg-[#082D4B] text-white" : "text-gray-500 hover:bg-gray-50"}`}
                  >
                    <Icon size={20} />
                    {tab.label}
                    {isActive && (
                      <motion.span
                        layoutId="informasi-active-tab"
                        className="absolute bottom-0 left-0 right-0 h-1 bg-[#E8C84A]"
                        transition={{ duration: 0.25, ease: MOTION_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-4 sm:p-6 md:p-12 min-h-[300px] md:min-h-[400px]">
              <AnimatePresence mode="wait">
                {activeTab === "maklumat" && (
                  <motion.div
                    key="maklumat"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-[#00223D] mb-4 md:mb-6 text-center">Maklumat Pelayanan</h3>
                    <div className="bg-gray-50 p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl border-l-4 border-[#E8C84A]">
                      <p className="text-base sm:text-lg md:text-xl text-gray-800 leading-relaxed text-center font-medium">
                        Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur
                      </p>
                      <p className="text-sm sm:text-base md:text-lg text-gray-800 leading-relaxed text-left font-medium mt-4">
                        Dengan ini, kami menyatakan sanggup:
                      </p>
                      <ol className="list-decimal pl-5 mt-2 text-sm sm:text-base md:text-lg text-gray-800 leading-relaxed font-medium space-y-2">
                        <li>
                          Menyelenggarakan pelayanan Pemasyarakatan sesuai dengan standar pelayanan yang telah ditetapkan;
                        </li>

                        <li>
                          Memberikan pelayanan yang profesional, transparan, akuntabel, dan berintegritas;
                        </li>

                        <li>
                          Menjamin pelayanan yang cepat, tepat, adil, dan tidak diskriminatif;
                        </li>

                        <li>
                          Mengedepankan prinsip pelayanan publik yang humanis dan berorientasi pada kepuasan masyarakat;
                        </li>

                        <li>
                          Menerima kritik, saran, dan pengaduan masyarakat sebagai bahan evaluasi peningkatan kualitas layanan.
                        </li>
                      </ol>
                      <p className="text-right font-bold text-[#00223D] mt-6">— Kepala Kantor Wilayah</p>
                    </div>
                  </motion.div>
                )}

                {activeTab === "standar" && (
                  <motion.div
                    key="standar"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-[#00223D] mb-4 md:mb-6">Daftar Standar Pelayanan</h3>
                    <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
                      {[
                        "Pelayanan Pengaduan Masyarakat",
                        "Pelayanan Informasi Publik",
                        "Layanan Izin Penelitian dan Riset",
                        "Layanan Bantuan Hukum (Bankum)",
                        "Layanan Konsultasi Pemasyarakatan",
                        "Layanan Pengajuan Cuti Bersyarat"
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3.5 sm:p-4 rounded-xl border border-gray-200 hover:border-[#E8C84A] hover:bg-yellow-50/30 cursor-pointer transition-colors">
                          <CheckCircle2 className="text-[#E8C84A] shrink-0" size={22} />
                          <span className="text-sm sm:text-base font-medium text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 md:mt-8 text-center">
                      <button className="text-sm sm:text-base text-[#082D4B] font-bold underline hover:text-blue-700 min-h-[44px] px-2">
                        Unduh Dokumen Lengkap Standar Pelayanan (PDF)
                      </button>
                    </div>
                  </motion.div>
                )}

                {activeTab === "kinerja" && (
                  <motion.div
                    key="kinerja"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: MOTION_EASE }}
                  >
                    <h3 className="text-xl sm:text-2xl font-bold text-[#00223D] mb-4 md:mb-6">Laporan Kinerja & Akuntabilitas</h3>
                    <p className="text-sm sm:text-base text-gray-600 mb-5 md:mb-6">Sebagai bentuk transparansi, kami mempublikasikan laporan kinerja tahunan dan triwulanan yang dapat diakses oleh publik.</p>
                    <div className="space-y-3 sm:space-y-4">
                      {[
                        "Laporan Kinerja Instansi Pemerintah (LKjIP) Tahun 2025",
                        "Laporan Realisasi Anggaran Tahun 2025",
                        "Rencana Kerja Tahunan (RKT) 2026"
                      ].map((item, idx) => (
                        <div key={idx} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-gray-100">
                          <div className="flex items-start sm:items-center gap-3 min-w-0">
                            <FileText className="text-gray-400 shrink-0 mt-0.5 sm:mt-0" size={20} />
                            <span className="text-sm sm:text-base font-medium text-[#00223D]">{item}</span>
                          </div>
                          <button className="self-start sm:self-auto px-4 py-2 min-h-[40px] bg-white rounded-lg shadow-sm text-sm font-bold text-[#082D4B] hover:bg-[#E8C84A] transition-colors border border-gray-200 shrink-0">
                            Segera
                          </button>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </section>
        </MotionReveal>
      </div>
    </main>
  );
}
