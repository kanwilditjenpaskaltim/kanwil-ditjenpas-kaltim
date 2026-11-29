export default function AdminGaleriPage() {
  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Galeri</h1>
          <p className="admin-page-subtitle">
            Kelola album dan dokumentasi foto/video kegiatan
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", padding: "60px 20px", color: "#64748b" }}>
        <p style={{ fontSize: "16px" }}>Modul ini akan tersedia setelah integrasi database MySQL.</p>
      </div>
    </div>
  );
}
