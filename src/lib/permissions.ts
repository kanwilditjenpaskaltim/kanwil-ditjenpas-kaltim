/**
 * Permissions Helper
 *
 * Utilitas untuk pengecekan hak akses berdasarkan role pengguna.
 * Saat ini logika permission sudah tertangani di AuthProvider (useAuth → hasPermission).
 *
 * File ini disiapkan untuk Tahap 3 (Backend API):
 * - Server-side permission check di API Route Handlers
 * - Middleware-level RBAC validation
 */

export type PermissionKey =
  | "berita"
  | "upt"
  | "layanan_publik"
  | "informasi"
  | "permohonan"
  | "user";

/**
 * Cek apakah role memiliki permission tertentu
 */
export function checkPermission(
  role: Record<string, unknown> | null,
  permission: PermissionKey
): boolean {
  if (!role) return false;
  const value = role[permission];
  return (
    value === 1 ||
    value === true ||
    String(value).trim() === "1" ||
    String(value).toLowerCase().trim() === "true"
  );
}
