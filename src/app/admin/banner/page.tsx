export default function AdminBannerPage() {
  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Banner & Slider</h1>
          <p className="admin-page-subtitle">
            Kelola banner dan slider pada halaman depan website
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", padding: "60px 20px", color: "#64748b" }}>
        <p style={{ fontSize: "16px" }}>Modul ini akan tersedia setelah integrasi database MySQL.</p>
      </div>
    </div>
  );
}
