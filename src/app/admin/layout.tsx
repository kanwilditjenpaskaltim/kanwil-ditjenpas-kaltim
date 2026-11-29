"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import AdminLayout from "@/components/admin/AdminLayout";
import PageLoader from "@/components/shared/PageLoader";
import "../admin.css";

export default function RootAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const { isAuthenticated, isLoading } = useAuth();

  // Halaman login tidak menggunakan shell sidebar/topbar AdminLayout
  // dan harus tetap dirender meski belum terautentikasi.
  if (pathname === "/admin/login" || pathname === "/admin/login/") {
    return (
      <>
        <Suspense fallback={null}>
          <PageLoader />
        </Suspense>
        {children}
      </>
    );
  }

  // Tampilkan loading saat cek auth
  if (isLoading) {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          background: "#0a0e1a",
          color: "rgba(255,255,255,0.5)",
          fontSize: "14px",
        }}
      >
        Memuat...
      </div>
    );
  }

  // Jika belum login, jangan render admin layout
  // (redirect sudah ditangani oleh AuthProvider)
  if (!isAuthenticated) {
    return null;
  }

  return (
    <>
      <Suspense fallback={null}>
        <PageLoader />
      </Suspense>
      <AdminLayout>{children}</AdminLayout>
    </>
  );
}
