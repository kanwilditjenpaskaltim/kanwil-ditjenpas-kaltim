"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth";
import { apiGetDashboard, type DashboardResponse } from "@/lib/api";
import { User, ShieldCheck, Mail, Calendar, Key, Newspaper } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import RecentNews from "@/components/admin/RecentNews";

export default function AdminDashboardPage() {
  const { user, role } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const data = await apiGetDashboard();
        setDashboardData(data);
      } catch (error) {
        console.error("Gagal mengambil data dashboard", error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchDashboard();
  }, []);

  const getPermissionStatus = (value: any) => {
    return (value === 1 || value === "1" || value === true || value === "true") 
      ? <span style={{color: "#4ade80"}}>Akses Diberikan</span> 
      : <span style={{color: "#f87171"}}>Akses Ditolak</span>;
  };

  return (
    <div className="admin-dashboard">
      {/* Full screen loading overlay for initial fetch */}
      {isLoading && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)',
          color: 'white'
        }}>
          <div style={{
            display: 'inline-block',
            width: '48px',
            height: '48px',
            border: '4px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '50%',
            borderTopColor: '#fff',
            animation: 'spin 1s ease-in-out infinite'
          }} />
          <p style={{ marginTop: '16px', fontSize: '18px', fontWeight: '500' }}>Memuat data dashboard...</p>
        </div>
      )}

      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Dashboard</h1>
          <p className="admin-page-subtitle">
            Selamat datang di Panel Admin Kanwil Ditjenpas Kalimantan Timur
          </p>
        </div>
        <p className="admin-page-date">
          {new Date().toLocaleDateString("id-ID", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </div>

      {/* Stats Section */}
      <div className="admin-stats-grid" style={{ gridTemplateColumns: "1fr", maxWidth: "400px" }}>
        <StatCard
          title="Berita Terbit"
          value={isLoading ? "..." : (dashboardData?.totalBerita || 0)}
          icon={Newspaper}
          description="Total Berita Terbit"
          accentColor="#E8C84A"
        />
      </div>

      <div style={{ marginTop: "24px" }}>
        <RecentNews 
          newsList={dashboardData?.recentNews || []} 
          isLoading={isLoading} 
        />
      </div>
    </div>
  );
}
