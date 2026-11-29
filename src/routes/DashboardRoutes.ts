import {
  LayoutDashboard,
  Newspaper,
  Building2,
  Info,
  Settings,
  Globe,
  List,
  FolderTree,
} from "lucide-react";

export const DashboardMenu = [
  {
    label: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Berita & Publikasi",
    icon: Newspaper,
    subItems: [
      { label: "Semua Berita", href: "/admin/berita", icon: List },
      { label: "Kategori", href: "/admin/berita/kategori", icon: FolderTree },
    ],
  },
  /*
  {
    label: "Data UPT",
    href: "/admin/upt",
    icon: Building2,
  },
  {
    label: "Layanan Publik",
    href: "/admin/layanan",
    icon: Globe,
  },
  {
    label: "Informasi Instansi",
    href: "/admin/instansi",
    icon: Info,
  },
  {
    label: "Pengaturan",
    href: "/admin/pengaturan",
    icon: Settings,
  },
  */
];
