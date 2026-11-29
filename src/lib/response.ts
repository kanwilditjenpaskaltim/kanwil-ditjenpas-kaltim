/**
 * Standarisasi Format Respons API
 *
 * File ini disiapkan untuk Tahap 3 (Backend API).
 * Semua endpoint akan menggunakan format respons seragam.
 *
 * Catatan: Import NextResponse dan implementasi fungsi helper
 * akan diaktifkan pada Tahap 3 ketika output: "export" dilepas
 * dan Next.js berjalan dalam mode server.
 */

export interface ApiResponseBody<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  timestamp: string;
}
