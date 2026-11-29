const INITIAL_COMPLAINTS = [
  {
    id: 1,
    subject: "Jadwal Kunjungan Lapas Samarinda",
    date: "30 Agustus 2026",
    status: "menunggu",
  },
  {
    id: 2,
    subject: "Permintaan Informasi Prosedur Bebas Bersyarat",
    date: "28 Agustus 2026",
    status: "diproses",
  },
  {
    id: 3,
    subject: "Laporan Kondisi Fasilitas Rutan Tenggarong",
    date: "26 Agustus 2026",
    status: "selesai",
  },
  {
    id: 4,
    subject: "Permohonan Izin Kunjungan Khusus",
    date: "25 Agustus 2026",
    status: "menunggu",
  },
];

const globalForComplaints = global as unknown as { complaintsData: any[] };

export const RecentComplaintsData = globalForComplaints.complaintsData || INITIAL_COMPLAINTS;

if (process.env.NODE_ENV !== "production") {
  globalForComplaints.complaintsData = RecentComplaintsData;
}
