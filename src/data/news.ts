export interface NewsItem {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  thumb_image?: string;
  content_image?: string;
  author?: string;
}

import { NewsData } from "@/data/berita/NewsData";

/**
 * Mengambil daftar berita statik dari data lokal (kompilasi berita-statik.md).
 * Integrasi Google Sheets API untuk berita dinonaktifkan sementara.
 */
export async function getNewsAPI(): Promise<NewsItem[]> {
  return NewsData.filter((item) => item.status === "published").map((item) => ({
    slug: item.slug || "",
    title: item.title,
    category: item.category,
    date: item.date,
    excerpt: item.excerpt || "",
    content: item.content || "",
    thumb_image: item.thumb_image,
    content_image: item.content_image,
    author: item.author || "Kanwil Ditjenpas Kaltim",
  }));
}
