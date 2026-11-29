/**
 * Validation Helper
 *
 * File ini disiapkan untuk Tahap 3 (Backend API):
 * - Validasi payload request menggunakan Zod atau Yup
 * - Skema validasi reusable untuk setiap endpoint API
 *
 * Contoh penggunaan (Zod):
 *
 * import { z } from "zod";
 *
 * export const loginSchema = z.object({
 *   nip: z.string().min(1, "NIP wajib diisi"),
 *   password: z.string().min(3, "Password minimal 3 karakter"),
 * });
 *
 * export const beritaSchema = z.object({
 *   title: z.string().min(1, "Judul wajib diisi"),
 *   slug: z.string().min(1),
 *   category_id: z.number(),
 *   status: z.enum(["draft", "published"]),
 *   content: z.string(),
 * });
 */

export {};
