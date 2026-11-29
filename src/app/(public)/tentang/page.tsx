"use client";

import Image from "next/image";
import { Target, Eye } from "lucide-react";
import { MotionReveal } from "@/components/public/MotionPrimitives";


export default function TentangPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FC] pb-24">
      {/* Hero Header */}
      <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-40 md:pb-20 bg-[#00223D] overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="container relative z-10 text-center">
          <p className="text-[#E8C84A] font-semibold text-sm sm:text-base md:text-lg mb-3 md:mb-4">Profil Instansi</p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6">
            Tentang Kanwil Ditjenpas<br className="hidden md:block" /> Kalimantan Timur
          </h1>
          <p className="text-white/80 max-w-7xl mx-auto text-sm sm:text-base md:text-lg mt-4 md:mt-6 leading-relaxed">
            Menyelenggarakan sistem pemasyarakatan yang profesional, akuntabel, dan berintegritas melalui pembinaan warga binaan, pelayanan tahanan, pembimbingan kemasyarakatan, serta pengelolaan keamanan dan ketertiban guna mewujudkan reintegrasi sosial dan perlindungan hak asasi manusia di wilayah Kalimantan Timur.
          </p>
        </div>
      </section>

      <div className="container mt-8 md:mt-16 space-y-12 md:space-y-24">
        {/* Sejarah Singkat */}
        <MotionReveal>
          <section>
            <div className="text-center mt-4 md:mt-16 mb-6 md:mb-10">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00223D]">Sejarah & Profil Singkat</h2>
              <div className="w-16 md:w-20 h-1.5 bg-[#E8C84A] mx-auto mt-3 md:mt-4 rounded-full" />
            </div>
            <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg border border-gray-100 text-gray-700 text-sm sm:text-base leading-relaxed text-left sm:text-justify space-y-4">
              <p>
                Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur
                merupakan instansi vertikal di daerah yang berada di bawah
                Direktorat Jenderal Pemasyarakatan yang merupakan bagian dari
                Kementerian Imigrasi dan Pemasyarakatan Republik Indonesia.
                Keberadaan kantor wilayah ini merupakan bagian dari upaya pemerintah
                dalam menyelenggarakan sistem pemasyarakatan yang efektif,
                terkoordinasi, dan sesuai dengan kebijakan nasional di bidang
                pemasyarakatan.
              </p>
              <p>
                Dalam menjalankan tugas dan fungsinya, Kantor Wilayah Direktorat
                Jenderal Pemasyarakatan Kalimantan Timur memiliki peran strategis
                dalam pembinaan, pengamanan, serta peningkatan kualitas pelayanan
                pemasyarakatan di wilayah Kalimantan Timur. Melalui berbagai program
                pembinaan dan pengawasan, kantor wilayah ini terus berupaya
                mewujudkan sistem pemasyarakatan yang humanis dan berkeadilan.
              </p>
            </div>
          </section>
        </MotionReveal>

        {/* Visi & Misi Section */}
        <section>
          <MotionReveal className="text-center mb-8 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00223D]">Visi & Misi</h2>
            <div className="w-16 md:w-20 h-1.5 bg-[#E8C84A] mx-auto mt-3 md:mt-4 rounded-full" />
          </MotionReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
            <MotionReveal delay={0.05} className="bg-white rounded-2xl p-5 sm:p-6 md:p-8 border-t-4 border-[#E8C84A] shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-[#082D4B] rounded-xl flex items-center justify-center mb-5 md:mb-6">
                <Eye className="text-[#E8C84A]" size={26} />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-[#00223D] mb-3 md:mb-4">Visi</h2>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed text-left sm:text-justify">
                &quot;Terwujudnya Pemasyarakatan yang Profesional dalam Mendukung Penegakan Hukum Berbasis Hak Asasi Manusia yang Berkeadilan untuk Mewujudkan Indonesia Maju yang Berdaulat, Mandiri dan Berkepribadian, berlandaskan Gotong Royong.&quot;
              </p>
            </MotionReveal>
            <MotionReveal delay={0.14} className="bg-white rounded-2xl p-5 sm:p-6 md:p-8 border-t-4 border-[#E8C84A] shadow-xl hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-[#082D4B] rounded-xl flex items-center justify-center mb-5 md:mb-6">
                <Target className="text-[#E8C84A]" size={26} />
              </div>
              <h2 className="text-xl md:text-2xl font-bold text-[#00223D] mb-3 md:mb-4">Misi</h2>
              <ul className="space-y-3 sm:space-y-4 text-gray-700 text-sm sm:text-base">
                {[
                  "Mendukung Penegakan Hukum di Bidang Penyelenggaraan Pemasyarakatan yang Bebas dari Korupsi, Bermartabat dan Terpercaya",
                  "Ikut Serta dalam Menjaga Stabilitas Kemanan Melalui Peran Pemasyarakatan",
                  "Mewujudkan Penyelenggaraan Pemasyarakatan yang Profesional dalam Mendukung Penegakan Hukum Berbasis Hak Asasi Manusia yang Berkeadilan",
                  "Melaksanakan Tata Laksana Pemerintahan yang Baik Melalui Reformasi Birokrasi"
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="w-6 h-6 rounded-full bg-[#E8C84A]/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="font-bold text-sm text-[#00223D]">{idx + 1}</span>
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </MotionReveal>
          </div>
        </section>
        {/* Tugas dan Fungsi */}
        <MotionReveal>
          <section>
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00223D]">Tugas dan Fungsi</h2>
              <div className="w-16 md:w-20 h-1.5 bg-[#E8C84A] mx-auto mt-3 md:mt-4 rounded-full" />
            </div>
            <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg border border-gray-100">
              <p className="text-gray-700 text-sm sm:text-base mb-6 md:mb-8 text-center max-w-3xl mx-auto">
                Berdasarkan Pasal 4 Undang-Undang Nomor 22 Tahun 2022 tentang Pemasyarakatan, penyelenggaraan sistem pemasyarakatan mencakup 6 fungsi utama:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-3 md:grid-flow-col gap-3 sm:gap-4 md:gap-6">
                {[
                  "Pelayanan: Pemenuhan hak dasar dan perlindungan bagi tahanan dan anak pada proses peradilan.",
                  "Pembinaan: Kegiatan untuk memulihkan kesadaran, mengembangkan potensi, dan memperbaiki kualitas warga binaan.",
                  "Pembimbingan Kemasyarakatan: Pendampingan dan pengawasan terhadap klien pemasyarakatan yang menjalani integrasi sosial.",
                  "Perawatan: Pemeliharaan kesehatan fisik dan mental bagi tahanan dan narapidana.",
                  "Pengamanan: Menjaga keamanan, ketertiban, dan pencegahan gangguan di dalam maupun luar fasilitas pemasyarakatan.",
                  "Pengamatan: Pengamatan dan penilaian berkala terhadap perilaku dan perkembangan warga binaan."
                ].map((tugas, idx) => {
                  const [title, ...descArr] = tugas.split(':');
                  const desc = descArr.join(':');
                  return (
                    <div key={idx} className="flex gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-[#E8C84A]/20 flex items-center justify-center shrink-0">
                        <span className="font-bold text-sm sm:text-base text-[#00223D]">{idx + 1}</span>
                      </div>
                      <p className="text-gray-700 text-sm sm:text-base">
                        {desc ? <><span className="font-bold text-[#00223D]">{title}:</span>{desc}</> : title}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>
          </section>
        </MotionReveal>

        {/* Struktur Organisasi */}
        <MotionReveal>
          <section>
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-[#00223D]">Struktur Organisasi</h2>
              <div className="w-16 md:w-20 h-1.5 bg-[#E8C84A] mx-auto mt-3 md:mt-4 rounded-full" />
            </div>
            <div className="bg-white rounded-2xl md:rounded-3xl p-3 sm:p-4 md:p-6 shadow-xl border border-gray-100 overflow-x-auto">
              <Image
                src="/assets/struktur_organisasi_kanwil.webp"
                alt="Struktur Organisasi Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur"
                width={2048}
                height={1024}
                className="min-w-[560px] md:min-w-0 w-full h-auto rounded-xl md:rounded-2xl object-contain"
              />
            </div>
            <p className="text-xs text-gray-500 text-center mt-2 md:hidden">
              Geser ke samping untuk melihat detail bagan struktur organisasi
            </p>
          </section>
        </MotionReveal>

        {/* Profil Pimpinan
        <section className="bg-[#082D4B] rounded-3xl overflow-hidden shadow-2xl text-white mt-12 md:mt-16 mx-auto">
          <div className="grid md:grid-cols-12">
            <div className="md:col-span-4 lg:col-span-4 bg-gray-100 flex items-center justify-center p-6 sm:p-8 relative">
              <div className="absolute top-0 left-0 w-full h-2 md:w-2 md:h-full bg-[#E8C84A]" />
              <Image
                src="/assets/logo_pas.png"
                alt="Logo Pas"
                width={200}
                height={200}
                className="opacity-20 absolute inset-0 m-auto"
              />
              <div className="w-40 h-56 md:w-48 md:h-64 bg-gray-300 rounded-xl border-4 border-white shadow-xl flex items-center justify-center relative z-10 overflow-hidden">
                <span className="text-gray-500 font-medium text-sm md:text-base">Foto Pimpinan</span>
              </div>
            </div>
            <div className="md:col-span-8 lg:col-span-8 p-6 sm:p-10 lg:p-14 flex flex-col justify-center">
              <h3 className="text-[#E8C84A] font-semibold tracking-wider text-xs md:text-sm mb-2 uppercase">Profil Pimpinan</h3>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Nama Kepala Kantor Wilayah</h2>
              <p className="text-white/70 font-medium mb-4 md:mb-6 text-sm md:text-base">NIP. 1970XXXX XXXX XX X</p>

              <div className="space-y-4 text-white/80 leading-relaxed text-justify">
                <p>
                  Lahir di (Nama Kota), beliau telah mendedikasikan sebagian besar karirnya untuk Kementerian Imigrasi dan Pemasyarakatan Republik Indonesia, khususnya pada Direktorat Jenderal Pemasyarakatan.
                </p>
                <p>
                  Berkomitmen kuat untuk mewujudkan birokrasi yang bersih dan melayani, serta berfokus pada pendekatan humanis dalam proses pemasyarakatan dan reintegrasi sosial warga binaan pemasyarakatan di wilayah Kalimantan Timur.
                </p>
              </div>
            </div>
          </div>
        </section> */}

      </div>
    </main>
  );
}
