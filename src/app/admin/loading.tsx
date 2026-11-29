import { Loader2 } from "lucide-react";

export default function AdminLoading() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      width: '100%',
      backgroundColor: '#0f172a',
      color: 'white',
      gap: '16px'
    }}>
      <Loader2 size={48} className="admin-login-spinner" style={{ animation: 'spin 1s linear infinite' }} />
      <p style={{ fontSize: '18px', fontWeight: '500', opacity: 0.8 }}>Memuat data...</p>
    </div>
  );
}
