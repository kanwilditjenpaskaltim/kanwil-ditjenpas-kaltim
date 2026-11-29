export default function AdminMediaPage() {
  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Media Manager</h1>
          <p className="admin-page-subtitle">
            Pusat pengelolaan file media (gambar, dokumen, PDF)
          </p>
        </div>
      </div>
      <div style={{ textAlign: "center", padding: "60px 20px", color: "#64748b" }}>
        <p style={{ fontSize: "16px" }}>Modul ini akan tersedia setelah integrasi database MySQL.</p>
      </div>
    </div>
  );
}
