// Tipe dasar respons API standar
export interface ApiResponse<T = unknown> {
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

// Tipe user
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

// Tipe role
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
