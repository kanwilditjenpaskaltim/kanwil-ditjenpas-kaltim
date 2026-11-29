export interface User {
  id: string | number;
  nip: string;
  name: string;
  email: string;
  role_id: number;
  last_login?: string;
  created_at: string;
  updated_at?: string;
}

export interface Role {
  id: number;
  name: string;
  berita: number;
  upt: number;
  layanan_publik: number;
  informasi: number;
  permohonan: number;
  user: number;
}
