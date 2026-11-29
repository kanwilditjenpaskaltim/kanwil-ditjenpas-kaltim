export interface Pengaduan {
  id: number | string;
  ticket_number: string;
  nama_pelapor: string;
  email: string;
  telepon?: string;
  judul_aduan: string;
  isi_aduan: string;
  lampiran_url?: string;
  status: "menunggu" | "diproses" | "selesai" | "ditolak";
  tanggapan?: string;
  responded_by?: number | string;
  created_at: string;
  updated_at?: string;
}
