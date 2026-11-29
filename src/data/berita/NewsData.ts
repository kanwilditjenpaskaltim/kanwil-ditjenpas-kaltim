export type NewsItem = {
  id: number;
  title: string;
  category: string;
  date: string;
  status: "published" | "draft";
  image: boolean;
  views: number;
  slug?: string;
  excerpt?: string;
  content?: string;
  thumb_image?: string;
  content_image?: string;
  author?: string;
};

const TEMP_THUMB = "/assets/-.jpeg";

const INITIAL_NEWS: NewsItem[] = [
  {
    id: 1,
    title: "Bintorwasdal Kakanwil Ditjenpas Kaltim, Lapas Perempuan Tenggarong Kondusif",
    category: "Pemasyarakatan / Pengawasan",
    date: "26 November 2026",
    status: "published",
    image: true,
    views: 245,
    slug: "bintorwasdal-kakanwil-ditjenpas-kaltim-lapas-perempuan-tenggarong-kondusif",
    excerpt:
      "Tenggarong — Kepala Kantor Wilayah Direktorat Jenderal Pemasyarakatan (Kakanwil Ditjenpas) Kalimantan Timur, Yan Rusmanto melaksanakan kegiatan Pembinaan, Monitoring, Pengawasan, dan Pengendalian (Bintorwasdal) di Lembaga Pemasyarakatan (Lapas) Perempuan Kelas IIA Tenggarong.",
    content:
      "<p>Tenggarong — Kepala Kantor Wilayah Direktorat Jenderal Pemasyarakatan (Kakanwil Ditjenpas) Kalimantan Timur, Yan Rusmanto melaksanakan kegiatan Pembinaan, Monitoring, Pengawasan, dan Pengendalian (Bintorwasdal) di Lembaga Pemasyarakatan (Lapas) Perempuan Kelas IIA Tenggarong.</p><p>Dalam peninjauan langsung tersebut, Kakanwil memeriksa area dapur, ruang pelayanan, blok hunian warga binaan, serta kesiapsiagaan petugas pengamanan. Hasil pemantauan menunjukkan bahwa situasi keamanan dan ketertiban di Lapas Perempuan Tenggarong berada dalam kondisi aman dan kondusif.</p><p>Kakanwil Yan Rusmanto juga berpesan kepada Kepala Lapas Perempuan Tenggarong, Riva beserta seluruh jajaran agar senantiasa menjaga integritas, meningkatkan kualitas layanan pemasyarakatan, serta memastikan pemenuhan hak dasar dan pembinaan bagi seluruh warga binaan pemasyarakatan (WBP) berjalan optimal.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 2,
    title: "Kanwil Ditjenpas Kaltim Teken MoU Unikarta: Kualitas Pendidikan & Pembinaan",
    category: "Vox Pop / Politik & Hukum",
    date: "26 November 2026",
    status: "published",
    image: true,
    views: 218,
    slug: "kanwil-ditjenpas-kaltim-teken-mou-unikarta-kualitas-pendidikan-pembinaan",
    excerpt:
      "Tenggarong — Kakanwil Ditjenpas Kaltim, Yan Rusmanto melaksanakan penandatanganan perjanjian kerja sama (MoU) dengan Rektor Universitas Kutai Kartanegara (Unikarta) Tenggarong, Prof. Dr. Ir. Ince Raden pada Kamis (26/11).",
    content:
      "<p>Tenggarong — Kakanwil Ditjenpas Kaltim, Yan Rusmanto melaksanakan penandatanganan perjanjian kerja sama (MoU) dengan Rektor Universitas Kutai Kartanegara (Unikarta) Tenggarong, Prof. Dr. Ir. Ince Raden pada Kamis (26/11).</p><p>Perjanjian kerja sama tersebut dilaksanakan sebagai upaya strategis dalam meningkatkan kualitas pendidikan, penelitian, pengabdian kepada masyarakat, serta penguatan program pembinaan kepribadian dan kemandirian bagi warga binaan pemasyarakatan di wilayah Kalimantan Timur.</p><p>Melalui sinergi antara jajaran pemasyarakatan dan perguruan tinggi ini, diharapkan terbangun kolaborasi berkelanjutan dalam mendukung reintegrasi sosial serta pengembangan kapasitas sumber daya manusia di lingkungan pemasyarakatan.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 3,
    title: "Kakanwil Ditjenpas Kaltim Hadiri Pelepasan Peserta PKP Angkatan III 2026",
    category: "Pemasyarakatan / Pengembangan SDM",
    date: "25 November 2026",
    status: "published",
    image: true,
    views: 190,
    slug: "kakanwil-ditjenpas-kaltim-hadiri-pelepasan-peserta-pkp-angkatan-iii-2026",
    excerpt:
      "Samarinda — Kepala Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur, Yan Rusmanto menghadiri acara pelepasan peserta Pelatihan Kepemimpinan Pengawas (PKP) Angkatan III Tahun 2026.",
    content:
      "<p>Samarinda — Kepala Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur, Yan Rusmanto menghadiri acara pelepasan peserta Pelatihan Kepemimpinan Pengawas (PKP) Angkatan III Tahun 2026.</p><p>Dalam kesempatan tersebut, Yan Rusmanto menyampaikan apresiasi kepada seluruh peserta yang telah menyelesaikan rangkaian pelatihan dengan baik dan penuh dedikasi.</p><p>Yan Rusmanto berharap kegiatan ini dapat meningkatkan kapasitas sumber daya manusia aparatur pemasyarakatan, memperkuat kompetensi manajerial, serta mendorong lahirnya inovasi pelayanan publik yang berdampak nyata di setiap satuan kerja.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 4,
    title: "Kakanwil Pimpin Razia Gabungan, Sinergi TNI-Polri dan BNN Berantas Narkoba!",
    category: "Politik & Hukum / Keamanan",
    date: "19 November 2026",
    status: "published",
    image: true,
    views: 340,
    slug: "kakanwil-pimpin-razia-gabungan-sinergi-tni-polri-dan-bnn-berantas-narkoba",
    excerpt:
      "Samarinda — Dalam rangka memperingati Hari Bakti Kementerian Imigrasi dan Pemasyarakatan, Kakanwil Ditjenpas Kaltim, Yan Rusmanto memimpin langsung pelaksanaan razia gabungan di lingkungan lembaga pemasyarakatan.",
    content:
      "<p>Samarinda — Dalam rangka memperingati Hari Bakti Kementerian Imigrasi dan Pemasyarakatan, Kakanwil Ditjenpas Kaltim, Yan Rusmanto memimpin langsung pelaksanaan razia gabungan di lingkungan lembaga pemasyarakatan.</p><p>Rangkaian kegiatan diawali dengan apel persiapan yang dipimpin oleh Kakanwil serta melibatkan personel gabungan dari Polda Kalimantan Timur, Polresta Samarinda, Kodim 0901/Samarinda, Brimob, serta Badan Narkotika Nasional (BNN).</p><p>\"Saya tegaskan, pemberantasan narkoba di lingkungan pemasyarakatan membutuhkan kerja sama dan sinergi seluruh pihak. Laksanakan tugas dengan tegas, profesional, dan tetap humanis,\" tegas Yan Rusmanto. Razia gabungan ini menjadi wujud nyata sinergitas lintas instansi dalam memperkuat pengawasan, mencegah potensi peredaran narkoba, serta memastikan lingkungan lapas tetap aman dan kondusif.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 5,
    title: "IMIPAS Kaltim Gelar Upacara Peringatan Hari Bhakti IMIPAS Ke-2 Tahun 2026",
    category: "Pemasyarakatan / Kegiatan Kelembagaan",
    date: "19 November 2026",
    status: "published",
    image: true,
    views: 275,
    slug: "tasyakuran-hari-bhakti-ke-2-kemenimipas-perkuat-sinergi-dan-pengabdian",
    excerpt:
      "Samarinda — Jajaran Kementerian Imigrasi dan Pemasyarakatan (IMIPAS) di wilayah Kalimantan Timur menyelenggarakan Upacara Peringatan Hari Bhakti IMIPAS Ke-2 Tahun 2026 secara khidmat.",
    content:
      "<p>Samarinda — Jajaran Kementerian Imigrasi dan Pemasyarakatan (IMIPAS) di wilayah Kalimantan Timur menyelenggarakan Upacara Peringatan Hari Bhakti IMIPAS Ke-2 Tahun 2026 secara khidmat.</p><p>Momentum peringatan hari bhakti ke-2 ini menjadi refleksi bagi seluruh jajaran imigrasi dan pemasyarakatan untuk terus meningkatkan soliditas, profesionalisme, serta integritas dalam memberikan pengabdian terbaik kepada masyarakat, bangsa, dan negara.</p><p>Kegiatan kemudian dilanjutkan dengan acara tasyakuran bersama unsur Forum Koordinasi Pimpinan Daerah (Forkopimda) sebagai wujud rasa syukur sekaligus penguatan sinergi kelembagaan di wilayah Kalimantan Timur.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 6,
    title: "Atasi Overkapasitas 350%, Kanwil-Pemprov Kaltara Siapkan Satker di Bulungan",
    category: "Vox Pop / Politik & Hukum",
    date: "17 November 2026",
    status: "published",
    image: true,
    views: 310,
    slug: "atasi-overkapasitas-350-kanwil-pemprov-kaltara-siapkan-satker-di-bulungan",
    excerpt:
      "Bulungan — Kanwil Ditjenpas Kalimantan Timur bersama Pemerintah Provinsi Kalimantan Utara (Pemprov Kaltara) terus mematangkan langkah strategis untuk mengatasi persoalan kelebihan kapasitas (overkapasitas) hunian pemasyarakatan yang mencapai angka 350 persen di wilayah Kalimantan Utara.",
    content:
      "<p>Bulungan — Kanwil Ditjenpas Kalimantan Timur bersama Pemerintah Provinsi Kalimantan Utara (Pemprov Kaltara) terus mematangkan langkah strategis untuk mengatasi persoalan kelebihan kapasitas (overkapasitas) hunian pemasyarakatan yang mencapai angka 350 persen di wilayah Kalimantan Utara.</p><p>Sebagai solusi jangka panjang, kedua pihak menyiapkan pembentukan dan pembangunan satuan kerja (satker) pemasyarakatan baru di Kabupaten Bulungan guna mengurai kepadatan penghuni serta mengoptimalkan pelaksanaan program pembinaan warga binaan.</p><p>Surat persetujuan terkait rencana penyiapan lahan dan pembentukan satker tersebut nantinya akan menjadi landasan utama dalam koordinasi teknis dan administrasi lanjutan antara jajaran Pemasyarakatan dengan Pemerintah Provinsi Kalimantan Utara.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 7,
    title: "Kakanwil Perkuat Kinerja Pelayanan dan Pengamanan Rutan Tanjung Redeb",
    category: "Pemasyarakatan / Penguatan Kinerja",
    date: "16 November 2026",
    status: "published",
    image: true,
    views: 164,
    slug: "kakanwil-perkuat-kinerja-pelayanan-dan-pengamanan-rutan-tanjung-redeb",
    excerpt:
      "Berau — Kakanwil Ditjenpas Kaltim, Yan Rusmanto melaksanakan evaluasi dan penguatan kinerja kepada seluruh jajaran petugas Rumah Tahanan Negara (Rutan) Kelas IIB Tanjung Redeb, Kabupaten Berau.",
    content:
      "<p>Berau — Kakanwil Ditjenpas Kaltim, Yan Rusmanto melaksanakan evaluasi dan penguatan kinerja kepada seluruh jajaran petugas Rumah Tahanan Negara (Rutan) Kelas IIB Tanjung Redeb, Kabupaten Berau.</p><p>Dalam arahannya, Kakanwil menekankan pentingnya deteksi dini gangguan keamanan dan ketertiban, peningkatan kewaspadaan petugas jaga, serta konsistensi dalam menerapkan standar operasional prosedur (SOP) pengamanan.</p><p>Selain aspek keamanan, Yan Rusmanto juga menginstruksikan jajaran Rutan Tanjung Redeb untuk menghadirkan pelayanan publik yang prima, transparan, dan bebas dari pungutan liar baik bagi masyarakat maupun warga binaan.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 8,
    title: "Fun Walk Kanwil Ditjenpas Kaltim Pererat Silaturahmi dan Sinergi Jajaran",
    category: "Sports / Kebersamaan",
    date: "15 November 2026",
    status: "published",
    image: true,
    views: 182,
    slug: "fun-walk-kanwil-ditjenpas-kaltim-pererat-silaturahmi-dan-sinergi-jajaran",
    excerpt:
      "Samarinda — Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur menggelar kegiatan jalan sehat (Fun Walk) yang diikuti oleh seluruh pejabat struktural, pegawai, serta keluarga besar pemasyarakatan di lingkungan Kanwil Ditjenpas Kaltim.",
    content:
      "<p>Samarinda — Kantor Wilayah Direktorat Jenderal Pemasyarakatan Kalimantan Timur menggelar kegiatan jalan sehat (Fun Walk) yang diikuti oleh seluruh pejabat struktural, pegawai, serta keluarga besar pemasyarakatan di lingkungan Kanwil Ditjenpas Kaltim.</p><p>Kegiatan ini diselenggarakan dalam rangka memeriahkan Hari Bhakti Kementerian Imigrasi dan Pemasyarakatan sekaligus menjaga kebugaran jasmani para pegawai di tengah padatnya rutinitas tugas.</p><p>Suasana keakraban dan kebersamaan mewarnai jalannya kegiatan yang diharapkan mampu mempererat tali silaturahmi, membangun kekompakan tim, serta memperkuat sinergi seluruh jajaran.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 9,
    title: "Fun Walk Hari Bhakti Kementerian Imipas Meriahkan Kota Raja",
    category: "Sports / Hari Bhakti Imipas",
    date: "14 November 2026",
    status: "published",
    image: true,
    views: 150,
    slug: "fun-walk-hari-bhakti-kementerian-imipas-meriahkan-kota-raja",
    excerpt:
      "Tenggarong — Kakanwil Ditjenpas Kaltim, Yan Rusmanto menghadiri kegiatan Fun Walk dalam rangka Hari Bhakti Kementerian Imigrasi dan Pemasyarakatan yang diselenggarakan oleh Lapas Kelas IIA Tenggarong di Kota Raja Tenggarong.",
    content:
      "<p>Tenggarong — Kakanwil Ditjenpas Kaltim, Yan Rusmanto menghadiri kegiatan Fun Walk dalam rangka Hari Bhakti Kementerian Imigrasi dan Pemasyarakatan yang diselenggarakan oleh Lapas Kelas IIA Tenggarong di Kota Raja Tenggarong.</p><p>Kegiatan tersebut turut diikuti secara antusias oleh jajaran Lapas Perempuan Kelas IIA Tenggarong, Lembaga Pembinaan Khusus Anak (LPKA) Kelas II Tenggarong, serta keluarga besar petugas pemasyarakatan.</p><p>Melalui kegiatan olahraga bersama lintas satuan kerja di Tenggarong ini, solidaritas antarunit pelaksana teknis pemasyarakatan semakin kokoh dalam mendukung pelaksanaan tugas dan fungsi pelayanan kepada masyarakat.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
  {
    id: 10,
    title: "Kakanwil Ditjenpas Kaltim Apresiasi Peraih Emas PORPROV KORPRI IV",
    category: "Apresiasi / Prestasi Pegawai",
    date: "09 November 2026",
    status: "published",
    image: true,
    views: 198,
    slug: "kakanwil-ditjenpas-kaltim-apresiasi-peraih-emas-porprov-korpri-iv",
    excerpt:
      "Samarinda — Kakanwil Ditjenpas Kaltim, Yan Rusmanto memberikan apresiasi tinggi kepada pegawai jajaran pemasyarakatan Kalimantan Timur yang berhasil meraih medali emas pada ajang Pekan Olahraga Provinsi (PORPROV) KORPRI IV.",
    content:
      "<p>Samarinda — Kakanwil Ditjenpas Kaltim, Yan Rusmanto memberikan apresiasi tinggi kepada pegawai jajaran pemasyarakatan Kalimantan Timur yang berhasil meraih medali emas pada ajang Pekan Olahraga Provinsi (PORPROV) KORPRI IV.</p><p>Prestasi membanggakan tersebut dinilai menjadi bukti bahwa aparatur sipil negara (ASN) di lingkungan pemasyarakatan tidak hanya berdedikasi tinggi dalam menjalankan tugas kedinasan, tetapi juga mampu berprestasi di bidang olahraga.</p><p>Kakanwil berharap capaian medali emas ini dapat menjadi inspirasi dan motivasi bagi seluruh pegawai lainnya untuk terus mengembangkan potensi diri serta mengharumkan nama institusi.</p>",
    thumb_image: TEMP_THUMB,
    content_image: TEMP_THUMB,
    author: "Kanwil Ditjenpas Kaltim",
  },
];

const globalForNews = global as unknown as { newsData: NewsItem[] };

export const NewsData: NewsItem[] = globalForNews.newsData || INITIAL_NEWS;

if (process.env.NODE_ENV !== "production") {
  globalForNews.newsData = NewsData;
}
