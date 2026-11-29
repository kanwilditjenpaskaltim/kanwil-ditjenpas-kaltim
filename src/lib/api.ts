/**
 * API Client untuk Google Apps Script Backend (Kanwil)
 */

// Mengambil URL GAS dari Environment Variables
const API_BASE = process.env.NEXT_PUBLIC_GAS_API_URL || "";

// ── Types ────────────────────────────────────────────

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data: T;
  timestamp: string;
  version: string;
}

export interface UserData {
  id: string;
  nip: string;
  name: string;
  email: string;
  role_id: number;
  last_login: string;
  created_at: string;
  updated_at: string;
}

export interface RoleData {
  id: number;
  name: string;
  berita: number;
  upt: number;
  layanan_publik: number;
  informasi: number;
  permohonan: number;
  user: number;
}

export interface LoginResponse {
  user: UserData;
  role: RoleData;
  accessToken: string;
}

// ── Session Management ─────────────────────────────────

const TOKEN_KEY = "kanwil_access_token";
const USER_KEY = "kanwil_user";
const ROLE_KEY = "kanwil_role";

export function getStoredToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function getStoredUser(): UserData | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function getStoredRole(): RoleData | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(ROLE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function storeAuthData(data: LoginResponse): void {
  localStorage.setItem(TOKEN_KEY, data.accessToken);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  localStorage.setItem(ROLE_KEY, JSON.stringify(data.role));
}

export function clearAuthData(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(ROLE_KEY);
}

// ── Core Fetch ───────────────────────────────────────

async function apiFetch<T>(
  action: string,
  payload: Record<string, unknown> = {}
): Promise<ApiResponse<T>> {
  if (!API_BASE) {
    throw new Error("NEXT_PUBLIC_GAS_API_URL belum diatur di .env.local");
  }

  const body = {
    action: action,
    ...payload
  };

  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    redirect: "follow",
    body: JSON.stringify(body),
  });
  
  const json = await res.json();

  if (!json.success) {
    throw new Error(json.message || "Terjadi kesalahan pada server");
  }

  return json as ApiResponse<T>;
}

// ── Auth API ─────────────────────────────────────────

export async function apiLogin(
  nip: string,
  password: string
): Promise<LoginResponse> {
  const result = await apiFetch<LoginResponse>("login", { nip, password });
  storeAuthData(result.data);
  return result.data;
}

export function apiLogout(): void {
  clearAuthData();
}

// ── Dashboard API ──────────────────────────────────────

export interface DashboardResponse {
  totalBerita: number;
  recentNews: {
    id: string;
    title: string;
    status: string;
    created_at: string;
  }[];
}

export async function apiGetDashboard(): Promise<DashboardResponse> {
  const result = await apiFetch<DashboardResponse>("getDashboard");
  return result.data;
}

// ── Kategori Berita API ────────────────────────────────
export async function apiGetKategoriBerita(): Promise<any[]> {
  const result = await apiFetch<any[]>("getKategori");
  return result.data;
}

export async function apiCreateKategoriBerita(payload: any): Promise<any> {
  const result = await apiFetch<any>("createKategori", { data: payload });
  return result.data;
}

export async function apiUpdateKategoriBerita(id: string, payload: any): Promise<any> {
  const result = await apiFetch<any>("updateKategori", { id, data: payload });
  return result.data;
}

export async function apiDeleteKategoriBerita(id: string): Promise<any> {
  const result = await apiFetch<any>("deleteKategori", { id });
  return result.data;
}

// ── Berita API ─────────────────────────────────────────
export async function apiGetBerita(): Promise<any[]> {
  const result = await apiFetch<any[]>("getBerita");
  return result.data;
}

export async function apiCreateBerita(payload: any): Promise<any> {
  const result = await apiFetch<any>("createBerita", { data: payload });
  return result.data;
}

export async function apiUpdateBerita(id: string, payload: any): Promise<any> {
  const result = await apiFetch<any>("updateBerita", { id, data: payload });
  return result.data;
}

export async function apiDeleteBerita(id: string): Promise<any> {
  const result = await apiFetch<any>("deleteBerita", { id });
  return result.data;
}
