export default function PublicKontakPage() {
  return (
    <main className="min-h-screen bg-[#F7F9FC] pb-24">
      <section className="relative pt-28 pb-12 sm:pt-32 sm:pb-16 md:pt-40 md:pb-20 bg-[#00223D] overflow-hidden">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="container relative z-10 text-center">
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white mb-4 md:mb-6">
            Kontak & Pengaduan
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
            Hubungi kami atau sampaikan aspirasi dan pengaduan Anda melalui kanal resmi.
          </p>
        </div>
      </section>
      <div className="container mt-12">
        <div style={{ textAlign: "center", padding: "60px 20px", color: "#64748b" }}>
          <p style={{ fontSize: "16px" }}>Halaman kontak dalam pengembangan.</p>
        </div>
      </div>
    </main>
  );
}
