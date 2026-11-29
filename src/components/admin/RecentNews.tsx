"use client";

import { Newspaper, CheckCircle2, FileText } from "lucide-react";
import Link from "next/link";

interface RecentNewsProps {
  newsList: any[];
  isLoading: boolean;
}

const statusColors: Record<string, string> = {
  published: "#22c55e",
  draft: "#eab308",
};

export default function RecentNews({ newsList, isLoading }: RecentNewsProps) {
  return (
    <div className="admin-card">
      <div className="admin-card__header">
        <h2 className="admin-card__title">
          <Newspaper size={18} />
          Berita Terbaru
        </h2>
        <Link href="/admin/berita" className="admin-card__action">
          Lihat Semua →
        </Link>
      </div>
      <div className="admin-card__body">
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Tanggal</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={3} style={{ textAlign: "center", padding: "20px" }}>Memuat...</td>
                </tr>
              ) : newsList.length === 0 ? (
                <tr>
                  <td colSpan={3} style={{ textAlign: "center", padding: "20px" }}>Belum ada berita.</td>
                </tr>
              ) : (
                newsList.map((news) => (
                  <tr key={news.id}>
                    <td className="admin-table__title-cell">{news.title}</td>
                    <td className="admin-table__date-cell">
                      {news.created_at ? new Date(news.created_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                      }) : "-"}
                    </td>
                    <td>
                      <span
                        className="admin-badge"
                        style={{
                          backgroundColor: `${statusColors[String(news.status).toLowerCase()] || "#eab308"}18`,
                          color: statusColors[String(news.status).toLowerCase()] || "#eab308",
                        }}
                      >
                        {String(news.status).toLowerCase() === "published" || String(news.status).toLowerCase() === "terbit" ? (
                          <CheckCircle2 size={12} />
                        ) : (
                          <FileText size={12} />
                        )}
                        {String(news.status).toLowerCase() === "published" || String(news.status).toLowerCase() === "terbit" ? "Terbit" : "Draft"}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
