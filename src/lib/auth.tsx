"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  apiLogin,
  apiLogout,
  getStoredUser,
  getStoredRole,
  getStoredToken,
  type UserData,
  type RoleData,
  type LoginResponse,
} from "@/lib/api";

// ── Types ────────────────────────────────────────────

type PermissionKey =
  | "berita"
  | "upt"
  | "layanan_publik"
  | "informasi"
  | "permohonan"
  | "user";

interface AuthContextType {
  user: UserData | null;
  role: RoleData | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loginError: string | null;
  login: (nip: string, password: string) => Promise<LoginResponse>;
  logout: () => void;
  hasPermission: (permission: PermissionKey) => boolean;
}

// ── Context ──────────────────────────────────────────

const AuthContext = createContext<AuthContextType | null>(null);

// ── Provider ─────────────────────────────────────────

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<UserData | null>(null);
  const [role, setRole] = useState<RoleData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Inisialisasi: cek apakah ada session tersimpan
  useEffect(() => {
    const token = getStoredToken();
    const storedUser = getStoredUser();
    const storedRole = getStoredRole();

    if (token && storedUser && storedRole) {
      setUser(storedUser);
      setRole(storedRole);
    }

    setIsLoading(false);
  }, []);

  // Guard: redirect ke login jika belum terautentikasi & sedang di halaman admin
  useEffect(() => {
    if (isLoading) return;

    const isAdminRoute = pathname.startsWith("/admin");
    const isLoginRoute = pathname === "/admin/login" || pathname === "/login";

    // Jika akses /login (lama), redirect ke /admin/login
    if (pathname === "/login") {
      router.replace("/admin/login");
      return;
    }

    if (isAdminRoute && !isLoginRoute && !user) {
      router.replace("/admin/login");
    }

    if (isLoginRoute && user) {
      router.replace("/admin/dashboard");
    }
  }, [isLoading, user, pathname, router]);

  const login = useCallback(
    async (nip: string, password: string): Promise<LoginResponse> => {
      setLoginError(null);

      try {
        const result = await apiLogin(nip, password);

        setUser(result.user);
        setRole(result.role);

        router.push("/admin/dashboard");

        return result;
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat login";
        setLoginError(message);
        throw err;
      }
    },
    [router]
  );

  const logout = useCallback(() => {
    apiLogout();
    setUser(null);
    setRole(null);
    router.replace("/admin/login");
  }, [router]);

  const hasPermission = useCallback(
    (permission: PermissionKey): boolean => {
      if (!role) return false;

      const value = role[permission];

      return (
        value === 1 ||
        (value as unknown) === true ||
        String(value).trim() === "1" ||
        String(value).toLowerCase().trim() === "true"
      );
    },
    [role]
  );

  const isAuthenticated = !!user && !!getStoredToken();

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        isLoading,
        loginError,
        login,
        logout,
        hasPermission,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
