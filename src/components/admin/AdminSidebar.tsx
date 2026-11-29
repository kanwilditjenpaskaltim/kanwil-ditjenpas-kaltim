"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, LogOut, ChevronDown, ChevronRight } from "lucide-react";
import { DashboardMenu } from "@/routes/DashboardRoutes";
import { useAuth } from "@/lib/auth";

/**
 * Mapping antara label menu → permission key di tb_level_user.
 *
 * Jika menu tidak ada di sini, dianggap tidak perlu permission
 * (misalnya Dashboard, selalu tampil).
 */
const MENU_PERMISSIONS: Record<string, string> = {
  "Berita & Publikasi": "berita",
  "Data UPT": "upt",
  "Layanan Publik": "layanan_publik",
  "Informasi Instansi": "informasi",
  Pengaduan: "permohonan",
  Pengaturan: "user", // Pengaturan hanya untuk Super User
};

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, role, logout, hasPermission } = useAuth();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    "Berita & Publikasi": true,
  });

  const toggleMenu = (label: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  // Filter menu berdasarkan role permission
  const filteredMenu = useMemo(() => {
    return DashboardMenu.filter((item) => {
      const permKey = MENU_PERMISSIONS[item.label];
      // Jika tidak memerlukan permission, selalu tampil
      if (!permKey) return true;
      // Cek berdasarkan role
      return hasPermission(permKey as "berita" | "upt" | "layanan_publik" | "informasi" | "permohonan" | "user");
    });
  }, [hasPermission]);

  return (
    <aside className="admin-sidebar" onMouseLeave={() => setOpenMenus({})}>
      {/* Brand / Logo */}
      <div className="admin-sidebar__brand">
        <div className="admin-sidebar__logo">
          <Building2 size={24} />
        </div>
        <div className="admin-sidebar__brand-text">
          <span className="admin-sidebar__brand-title">Kanwil Ditjenpas</span>
          <span className="admin-sidebar__brand-subtitle">Kalimantan Timur</span>
        </div>
      </div>


      {/* Navigation */}
      <nav className="admin-sidebar__nav">
        <ul className="admin-sidebar__menu">
          {filteredMenu.map((item) => {
            const hasSub = !!item.subItems;
            let isActive = false;
            
            if (item.href) {
              isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            } else if (hasSub) {
              isActive = item.subItems!.some(
                (sub) => pathname === sub.href || pathname.startsWith(sub.href + "/")
              );
            }

            const Icon = item.icon;
            const isOpen = openMenus[item.label];

            return (
              <li key={item.label}>
                {hasSub ? (
                  <button
                    className={`admin-sidebar__link ${isActive ? "admin-sidebar__link--active" : ""}`}
                    onClick={() => toggleMenu(item.label)}
                  >
                    <Icon size={20} className="admin-sidebar__icon" />
                    <span className="admin-sidebar__label">{item.label}</span>
                    {isOpen ? (
                      <ChevronDown size={16} className="admin-sidebar__chevron" style={{ marginLeft: "auto" }} />
                    ) : (
                      <ChevronRight size={16} className="admin-sidebar__chevron" style={{ marginLeft: "auto" }} />
                    )}
                  </button>
                ) : (
                  <Link
                    href={item.href!}
                    className={`admin-sidebar__link ${isActive ? "admin-sidebar__link--active" : ""}`}
                  >
                    <Icon size={20} className="admin-sidebar__icon" />
                    <span className="admin-sidebar__label">{item.label}</span>
                  </Link>
                )}

                {/* Submenu Items */}
                {hasSub && isOpen && (
                  <ul className="admin-sidebar__submenu">
                    {item.subItems!.map((sub) => {
                      const isSubActive =
                        sub.href === "/admin/berita"
                          ? pathname === "/admin/berita"
                          : pathname === sub.href || pathname.startsWith(sub.href + "/");
                      const SubIcon = sub.icon;
                      return (
                        <li key={sub.href}>
                          <Link
                            href={sub.href}
                            onClick={() => {
                              setOpenMenus((prev) => ({
                                ...prev,
                                [item.label]: false,
                              }));
                            }}
                            className={`admin-sidebar__sublink ${
                              isSubActive ? "admin-sidebar__sublink--active" : ""
                            }`}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "12px",
                              textDecoration: "none",
                              padding: "10px 16px 10px 44px",
                              borderRadius: "12px",
                              color: isSubActive ? "#fff" : "rgba(255, 255, 255, 0.5)",
                              backgroundColor: isSubActive ? "rgba(255, 255, 255, 0.05)" : "transparent",
                              marginBottom: "4px",
                            }}
                          >
                            <SubIcon size={16} />
                            <span style={{ fontSize: "13px", fontWeight: isSubActive ? 500 : 400 }}>{sub.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="admin-sidebar__footer">
        <button
          className="admin-sidebar__link"
          onClick={logout}
        >
          <LogOut size={20} className="admin-sidebar__icon" />
          <span className="admin-sidebar__label">Keluar</span>
        </button>
      </div>
    </aside>
  );
}
