"use client";

import { useState, useEffect } from "react";
import {
  Newspaper,
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  X,
  Save,
  Loader2,
} from "lucide-react";
import { 
  apiGetBerita, 
  apiGetKategoriBerita, 
  apiCreateBerita, 
  apiUpdateBerita, 
  apiDeleteBerita 
} from "@/lib/api";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill-new"), { ssr: false });

const statusConfig = {
  published: { label: "Terbit", color: "#22c55e", icon: CheckCircle2 },
  draft: { label: "Draft", color: "#eab308", icon: FileText },
};

export default function AdminBeritaPage() {
  const [news, setNews] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Semua");
  const [activeStatus, setActiveStatus] = useState<"all" | "published" | "draft">("all");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category_id: "",
    status: "draft",
    excerpt: "",
    content: "",
    thumb_image: "",
    content_image: "",
  });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [beritaData, katData] = await Promise.all([
        apiGetBerita(),
        apiGetKategoriBerita()
      ]);
      setNews(beritaData || []);
      setCategories(katData || []);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filtered = news.filter((item) => {
    const matchSearch = item.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = activeCategory === "Semua" || String(item.category_id) === String(activeCategory);
    const itemStatus = String(item.status || '').trim().toLowerCase();
    const matchStatus = activeStatus === "all" || itemStatus === activeStatus;
    return matchSearch && matchCategory && matchStatus;
  });

  const handleDelete = async (id: string | number) => {
    if (confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      try {
        await apiDeleteBerita(String(id));
        fetchData();
      } catch (error) {
        alert("Gagal menghapus berita: " + error);
      }
    }
  };

  const handleOpenModal = (item?: any) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title || "",
        slug: item.slug || "",
        category_id: item.category_id || (categories.length > 0 ? categories[0].id : ""),
        status: item.status || "draft",
        excerpt: item.excerpt || "",
        content: item.content || "",
        thumb_image: item.thumb_image || "",
        content_image: item.content_image || "",
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: "",
        slug: "",
        category_id: categories.length > 0 ? categories[0].id : "",
        status: "draft",
        excerpt: "",
        content: "",
        thumb_image: "",
        content_image: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: "thumb_image" | "content_image") => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;
    setIsSaving(true);

    try {
      // Auto-generate slug if empty
      const slugToSave = formData.slug.trim() 
        ? formData.slug.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")
        : formData.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");

      // Get author_id from localStorage user data
      let authorId = "";
      try {
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          authorId = userData.id || "";
        }
      } catch (_) {}

      const payload = {
        ...formData,
        slug: slugToSave,
        author_id: editingItem?.author_id || authorId,
        published_at: formData.status === 'published' && (!editingItem || String(editingItem.status).toLowerCase() !== 'published') 
          ? new Date().toISOString() 
          : (editingItem?.published_at || ""),
      };

      if (editingItem) {
        await apiUpdateBerita(editingItem.id, payload);
      } else {
        await apiCreateBerita(payload);
      }

      await fetchData();
      setIsModalOpen(false);
    } catch (error: any) {
      alert("Gagal menyimpan berita: " + error.message);
    } finally {
      setIsSaving(false);
    }
  };

  const getCategoryName = (catId: any) => {
    const cat = categories.find(c => String(c.id) === String(catId));
    return cat ? cat.name : "Tidak ada kategori";
  };

  return (
    <div className="admin-dashboard">
      {/* Page Header */}
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">Berita & Publikasi</h1>
          <p className="admin-page-subtitle">
            Kelola berita dan publikasi kegiatan Kanwil Ditjenpas Kaltim
          </p>
        </div>
        <button className="admin-btn admin-btn--primary" onClick={() => handleOpenModal()}>
          <Plus size={18} />
          Tambah Berita
        </button>
      </div>

      {/* Filters */}
      <div className="admin-card">
        <div className="admin-card__body" style={{ padding: "20px 24px" }}>
          <div className="admin-filters">
            <div className="admin-search-box">
              <Search size={16} className="admin-search-box__icon" />
              <input
                type="text"
                placeholder="Cari berita..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="admin-search-box__input"
              />
            </div>

            <div className="admin-filter-group">
              <Filter size={16} />
              <button
                className={`admin-filter-chip ${activeCategory === "Semua" ? "admin-filter-chip--active" : ""}`}
                onClick={() => setActiveCategory("Semua")}
              >
                Semua
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  className={`admin-filter-chip ${String(activeCategory) === String(cat.id) ? "admin-filter-chip--active" : ""}`}
                  onClick={() => setActiveCategory(String(cat.id))}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="admin-filter-group">
              <select
                className="admin-form__input"
                style={{ width: "150px" }}
                value={activeStatus}
                onChange={(e) => setActiveStatus(e.target.value as any)}
              >
                <option value="all">Semua Status</option>
                <option value="published">Terbit</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="admin-table-wrapper">
          {isLoading ? (
            <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8" }}>
              <Loader2 className="animate-spin" size={24} style={{ margin: "0 auto", marginBottom: "8px" }} />
              Memuat data...
            </div>
          ) : (
            <>
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>JUDUL</th>
                    <th>TANGGAL</th>
                    <th>STATUS</th>
                    <th>KATEGORI</th>
                    <th style={{ width: "120px", textAlign: "right" }}>AKSI</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => {
                    const normalizedStatus = String(item.status || '').trim().toLowerCase() as keyof typeof statusConfig;
                    const StatusIcon = statusConfig[normalizedStatus]?.icon || FileText;
                    const statusLabel = statusConfig[normalizedStatus]?.label || "Draft";
                    const statusColor = statusConfig[normalizedStatus]?.color || "#94a3b8";

                    return (
                      <tr key={item.id}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <div
                              style={{
                                width: "48px",
                                height: "48px",
                                borderRadius: "8px",
                                background: "#f1f5f9",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                overflow: "hidden"
                              }}
                            >
                              {item.thumb_image && item.thumb_image.startsWith("data:image") ? (
                                <img src={item.thumb_image} alt="Thumb" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                              ) : item.thumb_image ? (
                                <img src={item.thumb_image} alt="Thumb" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                              ) : (
                                <ImageIcon size={20} color="#94a3b8" />
                              )}
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                              <span style={{ fontWeight: 600, color: "#0f172a" }}>
                                {item.title}
                              </span>
                              {item.slug && (
                                <span style={{ fontSize: "12px", color: "#64748b" }}>
                                  /{item.slug}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td style={{ color: "#64748b" }}>
                          {item.created_at ? new Date(item.created_at).toLocaleDateString("id-ID") : "-"}
                        </td>
                        <td>
                          <span
                            className="admin-badge"
                            style={{
                              backgroundColor: `${statusColor}15`,
                              color: statusColor,
                            }}
                          >
                            <StatusIcon size={14} />
                            {statusLabel}
                          </span>
                        </td>
                        <td>
                          <span className="admin-badge">{getCategoryName(item.category_id)}</span>
                        </td>
                        <td style={{ textAlign: "right" }}>
                          <div className="admin-table-actions">
                            <button className="admin-action-btn" title="Preview" onClick={() => window.open(`/berita/${item.id}`, '_blank')}>
                              <Eye size={16} />
                            </button>
                            <button className="admin-action-btn" title="Edit" onClick={() => handleOpenModal(item)}>
                              <Pencil size={16} />
                            </button>
                            <button className="admin-action-btn admin-action-btn--danger" title="Hapus" onClick={() => handleDelete(item.id)}>
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8" }}>
                  Tidak ada berita ditemukan
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="admin-modal-overlay">
          <div className="admin-modal" style={{ maxWidth: "800px" }}>
            <div className="admin-modal__header">
              <h3>{editingItem ? "Edit Berita" : "Tambah Berita"}</h3>
              <button className="admin-modal__close" onClick={() => setIsModalOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSave} style={{ display: "flex", flexDirection: "column", flex: 1, minHeight: 0 }}>
              <div className="admin-modal__body" style={{ display: "flex", flexDirection: "column", gap: "16px", paddingRight: "8px" }}>
                <div className="admin-form__row">
                  <div className="admin-form__group" style={{ flex: 2 }}>
                    <label className="admin-form__label">Judul Berita</label>
                    <input
                      type="text"
                      className="admin-form__input"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>
                  <div className="admin-form__group" style={{ flex: 1 }}>
                    <label className="admin-form__label">Slug (Opsional)</label>
                    <input
                      type="text"
                      className="admin-form__input"
                      value={formData.slug}
                      placeholder="contoh-judul-berita"
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                    />
                  </div>
                </div>
                
                <div className="admin-form__row">
                  <div className="admin-form__group">
                    <label className="admin-form__label">Kategori</label>
                    <select
                      className="admin-form__input"
                      value={formData.category_id}
                      onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                      required
                    >
                      <option value="">-- Pilih Kategori --</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="admin-form__group">
                    <label className="admin-form__label">Status</label>
                    <select
                      className="admin-form__input"
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value as "published" | "draft" })}
                    >
                      <option value="draft">Draft</option>
                      <option value="published">Terbit</option>
                    </select>
                  </div>
                </div>

                <div className="admin-form__group">
                  <label className="admin-form__label">Ringkasan (Excerpt)</label>
                  <textarea
                    className="admin-form__input"
                    rows={3}
                    value={formData.excerpt}
                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                    placeholder="Tulis ringkasan singkat berita..."
                  />
                </div>

                <div className="admin-form__group" style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: '300px' }}>
                  <label className="admin-form__label">Isi Konten Berita</label>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                    <ReactQuill 
                      theme="snow"
                      value={formData.content}
                      onChange={(content) => setFormData({ ...formData, content })}
                      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                      modules={{
                        toolbar: [
                          [{ 'header': [1, 2, 3, false] }],
                          ['bold', 'italic', 'underline', 'strike'],
                          [{'list': 'ordered'}, {'list': 'bullet'}],
                          ['link', 'clean']
                        ],
                      }}
                    />
                  </div>
                </div>

                <div className="admin-form__row" style={{ marginTop: '24px' }}>
                  {/* Thumbnail Upload */}
                  <div className="admin-form__group">
                    <label className="admin-form__label">Gambar Thumbnail</label>
                    <div 
                      style={{
                        border: "2px dashed #cbd5e1",
                        borderRadius: "12px",
                        padding: formData.thumb_image ? "8px" : "32px 16px",
                        textAlign: "center",
                        background: "#f8fafc",
                        position: "relative",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                      onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = "#3b82f6"; }}
                      onDragLeave={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = "#cbd5e1"; }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.currentTarget.style.borderColor = "#cbd5e1";
                        const file = e.dataTransfer.files?.[0];
                        if (file && file.type.startsWith('image/')) {
                          const reader = new FileReader();
                          reader.onloadend = () => setFormData(prev => ({ ...prev, thumb_image: reader.result as string }));
                          reader.readAsDataURL(file);
                        }
                      }}
                      onClick={() => document.getElementById("thumb-upload")?.click()}
                    >
                      <input
                        id="thumb-upload"
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={(e) => handleFileChange(e, "thumb_image")}
                      />
                      {formData.thumb_image ? (
                        <div style={{ position: "relative", width: "100%", height: "140px", borderRadius: "8px", overflow: "hidden" }}>
                          <img src={formData.thumb_image} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          <button 
                            type="button" 
                            onClick={(e) => { e.stopPropagation(); setFormData(prev => ({ ...prev, thumb_image: "" })); }}
                            style={{ position: "absolute", top: "8px", right: "8px", background: "rgba(0,0,0,0.5)", color: "#fff", border: "none", borderRadius: "50%", padding: "4px", cursor: "pointer" }}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", color: "#64748b" }}>
                          <ImageIcon size={32} opacity={0.5} />
                          <span style={{ fontSize: "14px" }}>Drag & Drop atau Klik untuk Upload Thumbnail</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Content Image Upload */}
                  <div className="admin-form__group">
                    <label className="admin-form__label">Gambar Konten Utama</label>
                    <div 
                      style={{
                        border: "2px dashed #cbd5e1",
                        borderRadius: "12px",
                        padding: formData.content_image ? "8px" : "32px 16px",
                        textAlign: "center",
                        background: "#f8fafc",
                        position: "relative",
                        cursor: "pointer",
                        transition: "all 0.2s"
                      }}
                      onDragOver={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = "#3b82f6"; }}
                      onDragLeave={(e) => { e.preventDefault(); e.currentTarget.style.borderColor = "#cbd5e1"; }}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.currentTarget.style.borderColor = "#cbd5e1";
                        const file = e.dataTransfer.files?.[0];
                        if (file && file.type.startsWith('image/')) {
                          const reader = new FileReader();
                          reader.onloadend = () => setFormData(prev => ({ ...prev, content_image: reader.result as string }));
                          reader.readAsDataURL(file);
                        }
                      }}
                      onClick={() => document.getElementById("content-upload")?.click()}
                    >
                      <input
                        id="content-upload"
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={(e) => handleFileChange(e, "content_image")}
                      />
                      {formData.content_image ? (
                        <div style={{ position: "relative", width: "100%", height: "140px", borderRadius: "8px", overflow: "hidden" }}>
                          <img src={formData.content_image} alt="Preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                          <button 
                            type="button" 
                            onClick={(e) => { e.stopPropagation(); setFormData(prev => ({ ...prev, content_image: "" })); }}
                            style={{ position: "absolute", top: "8px", right: "8px", background: "rgba(0,0,0,0.5)", color: "#fff", border: "none", borderRadius: "50%", padding: "4px", cursor: "pointer" }}
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ) : (
                        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", color: "#64748b" }}>
                          <ImageIcon size={32} opacity={0.5} />
                          <span style={{ fontSize: "14px" }}>Drag & Drop atau Klik untuk Upload Gambar Utama</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="admin-modal__footer">
                <button type="button" className="admin-btn admin-btn--outline" onClick={() => setIsModalOpen(false)} disabled={isSaving}>
                  Batal
                </button>
                <button type="submit" className="admin-btn admin-btn--primary" disabled={isSaving}>
                  {isSaving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
                  {isSaving ? "Menyimpan..." : "Simpan Berita"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
