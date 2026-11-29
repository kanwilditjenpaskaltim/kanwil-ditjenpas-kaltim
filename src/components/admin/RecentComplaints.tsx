import { MessageSquareWarning } from "lucide-react";

export default function RecentComplaints() {
  return (
    <div className="admin-card">
      <div className="admin-card__header">
        <h2 className="admin-card__title">
          <MessageSquareWarning size={18} />
          Pengaduan Terbaru
        </h2>
        <a href="/admin/pengaduan" className="admin-card__action">
          Lihat Semua →
        </a>
      </div>
      <div className="admin-card__body">
        <div style={{ textAlign: "center", padding: "30px 20px", color: "#64748b", fontSize: "14px" }}>
          <MessageSquareWarning size={32} style={{ margin: "0 auto 12px", opacity: 0.2 }} />
          <p>Belum ada pengaduan terbaru.</p>
        </div>
      </div>
    </div>
  );
}
