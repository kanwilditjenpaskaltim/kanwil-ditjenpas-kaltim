"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Mail, Lock, LogIn, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";

export default function AdminLogin() {
  const { login, loginError, isLoading: authLoading } = useAuth();
  const [nip, setNip] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await login(nip.trim(), password);
      // Router push handled by auth context
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat login"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const displayError = error || loginError;

  return (
    <div className="admin-login-layout">
      {/* Full screen loading overlay */}
      {(isSubmitting || authLoading) && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.8)',
          zIndex: 9999,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)',
          color: 'white'
        }}>
          <Loader2 size={48} className="admin-login-spinner" style={{ animation: 'spin 1s linear infinite' }} />
          <p style={{ marginTop: '16px', fontSize: '18px', fontWeight: '500' }}>Sedang mengautentikasi...</p>
        </div>
      )}
      <div className="admin-login-left">
        <div className="admin-login-bg" />
        <div className="admin-login-overlay" />
        <div className="admin-login-left-content fade-in-up">
          <div className="admin-login-logos">
            <img
              src="/assets/logo_imipas.png"
              alt="Logo Kementerian Imigrasi dan Pemasyarakatan"
              className="admin-login-logo admin-login-logo--imipas"
            />
            <img
              src="/assets/logo_pas_outline.png"
              alt="Logo Pemasyarakatan"
              className="admin-login-logo"
            />
          </div>
          <h1 className="admin-login-hero-title">
            Sistem Manajemen Informasi
            <br />
            Kanwil Ditjenpas Kaltim
          </h1>
          <p className="admin-login-hero-subtitle">
            Sistem manajemen terintegrasi untuk pengelolaan konten dan informasi publik Kanwil Ditjenpas Kalimantan Timur.
          </p>
        </div>
      </div>

      <div className="admin-login-right">
        <div className="admin-login-form-container fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="admin-login-header">
            <h2 className="admin-login-title">Selamat Datang</h2>
            <p className="admin-login-subtitle">Silakan masuk ke akun Anda</p>
          </div>

          {/* Error Alert */}
          {displayError && (
            <div className="admin-login-error" role="alert">
              <AlertCircle size={18} />
              <span>{displayError}</span>
            </div>
          )}

          <form className="admin-login-form" onSubmit={handleSubmit}>
            <div className="admin-login-input-group">
              <label htmlFor="nip" className="admin-login-label">
                NIP atau Email
              </label>
              <div className="admin-login-input-wrapper">
                <Mail className="admin-login-input-icon" size={20} />
                <input
                  type="text"
                  id="nip"
                  className="admin-login-input"
                  placeholder="Masukkan NIP atau email"
                  value={nip}
                  onChange={(e) => setNip(e.target.value)}
                  required
                  disabled={isSubmitting}
                  autoComplete="username"
                />
              </div>
            </div>

            <div className="admin-login-input-group">
              <div className="admin-login-label-row">
                <label htmlFor="password" className="admin-login-label">
                  Kata Sandi
                </label>
                <Link href="#" className="admin-login-forgot">
                  Lupa kata sandi?
                </Link>
              </div>
              <div className="admin-login-input-wrapper">
                <Lock className="admin-login-input-icon" size={20} />
                <input
                  type="password"
                  id="password"
                  className="admin-login-input"
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={isSubmitting}
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="admin-login-options">
              <label className="admin-login-checkbox-label">
                <input
                  type="checkbox"
                  className="admin-login-checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Ingat saya</span>
              </label>
            </div>

            <button
              type="submit"
              className="admin-login-btn"
              disabled={isSubmitting || authLoading}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={20} className="admin-login-spinner" />
                  Memproses...
                </>
              ) : (
                <>
                  <LogIn size={20} />
                  Masuk
                </>
              )}
            </button>
          </form>

          <div className="admin-login-footer">
            &copy; {new Date().getFullYear()} Kanwil Ditjenpas Kalimantan Timur.
          </div>
        </div>
      </div>
    </div>
  );
}
