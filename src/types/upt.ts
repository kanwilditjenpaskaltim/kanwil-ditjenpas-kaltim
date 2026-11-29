export interface UPTItem {
  id: number;
  name: string;
  type: "Lapas" | "Rutan" | "Bapas" | "LPKA" | "Rupbasan";
  class: string;
  location: string;
  address: string;
  phone?: string;
  service_hours?: string;
  social_media?: string;
}
