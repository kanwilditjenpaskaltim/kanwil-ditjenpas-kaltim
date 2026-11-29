"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  Bell,
  Search,
  Menu,
  X,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useAuth } from "@/lib/auth";

const breadcrumbMap: Record<string, string> = {
  admin: "Admin",
  dashboard: "Dashboard",
  berita: "Berita & Publikasi",
  kategori: "Kategori",
  halaman: "Halaman Statis",
  upt: "Data UPT",
  layanan: "Layanan Publik",
  instansi: "Informasi Instansi",
  pengumuman: "Pengumuman",
  banner: "Banner & Slider",
  galeri: "Galeri",
  media: "Media Manager",
  pengaduan: "Pengaduan",
  pengguna: "Manajemen Pengguna",
  pengaturan: "Pengaturan",
};

interface AdminTopbarProps {
  onMobileMenuToggle?: () => void;
  isMobileMenuOpen?: boolean;
}

export default function AdminTopbar({
  onMobileMenuToggle,
  isMobileMenuOpen,
}: AdminTopbarProps) {
  const pathname = usePathname();
  const { user, role, logout } = useAuth();
  const [showSearch, setShowSearch] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Generate breadcrumbs from pathname
  const segments = pathname.split("/").filter(Boolean);
  const breadcrumbs = segments.map((seg, i) => ({
    label: breadcrumbMap[seg] || seg,
    href: "/" + segments.slice(0, i + 1).join("/"),
    isLast: i === segments.length - 1,
  }));

  // User initial for avatar
  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  return (
    <header className="admin-topbar">
      <div className="admin-topbar__left">
        {/* Mobile menu button */}
        <button
          className="admin-topbar__mobile-btn"
          onClick={onMobileMenuToggle}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Breadcrumbs */}
        <nav className="admin-topbar__breadcrumbs" aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.href} className="admin-topbar__breadcrumb-item">
              {i > 0 && (
                <ChevronRight
                  size={14}
                  className="admin-topbar__breadcrumb-sep"
                />
              )}
              <span
                className={
                  crumb.isLast
                    ? "admin-topbar__breadcrumb--active"
                    : "admin-topbar__breadcrumb--muted"
                }
              >
                {crumb.label}
              </span>
            </span>
          ))}
        </nav>
      </div>

      <div className="admin-topbar__right">
        {/* Search */}
        <div className={`admin-topbar__search ${showSearch ? "admin-topbar__search--open" : ""}`}>
          <button
            className="admin-topbar__icon-btn"
            onClick={() => setShowSearch(!showSearch)}
            aria-label="Search"
          >
            <Search size={18} />
          </button>
          {showSearch && (
            <input
              className="admin-topbar__search-input"
              type="text"
              placeholder="Cari..."
              autoFocus
            />
          )}
        </div>

        {/* Notifications */}
        <button className="admin-topbar__icon-btn" aria-label="Notifications">
          <Bell size={18} />
          <span className="admin-topbar__badge">3</span>
        </button>

        {/* User avatar + dropdown */}
        <div
          className="admin-topbar__user"
          style={{ position: "relative", cursor: "pointer" }}
          onClick={() => setShowUserMenu(!showUserMenu)}
        >
          <div className="admin-topbar__avatar">
            <span>{userInitial}</span>
          </div>
          <div className="admin-topbar__user-info">
            <span className="admin-topbar__user-name">
              {user?.name || "User"}
            </span>
            <span className="admin-topbar__user-role">
              {role?.name || "—"}
            </span>
          </div>

          {/* Dropdown menu */}
          {showUserMenu && (
            <div
              className="admin-topbar__dropdown"
              style={{
                position: "absolute",
                top: "calc(100% + 8px)",
                right: 0,
                minWidth: "180px",
                background: "rgba(17, 24, 39, 0.98)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "12px",
                padding: "8px",
                zIndex: 100,
                boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
              }}
            >
              <div
                style={{
                  padding: "10px 12px",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  marginBottom: "4px",
                }}
              >
                <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>
                  {user?.name}
                </div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)", marginTop: "2px" }}>
                  NIP: {user?.nip}
                </div>
                <div style={{ fontSize: "11px", color: "rgba(255,255,255,0.4)" }}>
                  {role?.name}
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  logout();
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: "100%",
                  padding: "10px 12px",
                  background: "none",
                  border: "none",
                  color: "#ef4444",
                  fontSize: "13px",
                  cursor: "pointer",
                  borderRadius: "8px",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.background = "rgba(239,68,68,0.1)";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.background = "none";
                }}
              >
                <LogOut size={16} />
                Keluar
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
