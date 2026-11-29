export interface BeritaItem {
  id: number | string;
  title: string;
  slug: string;
  category_id: string | number;
  category_name?: string;
  status: "draft" | "published";
  excerpt: string;
  content: string;
  thumb_image?: string;
  content_image?: string;
  views: number;
  created_by?: string | number;
  created_at: string;
  updated_at?: string;
}

export interface KategoriBerita {
  id: number | string;
  name: string;
  slug: string;
  created_at?: string;
}
