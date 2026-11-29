export interface GaleriAlbum {
  id: number | string;
  title: string;
  description?: string;
  cover_image?: string;
  created_at: string;
}

export interface GaleriItem {
  id: number | string;
  album_id: number | string;
  media_url: string;
  media_type: "image" | "video";
  caption?: string;
  created_at: string;
}
