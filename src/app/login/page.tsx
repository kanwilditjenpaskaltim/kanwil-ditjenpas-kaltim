import { redirect } from "next/navigation";

/**
 * Redirect /login -> /admin/login
 * Halaman ini hanya berfungsi sebagai pengarah otomatis
 * agar user lama yang terbiasa mengakses /login tidak tersesat.
 */
export default function LoginRedirectPage() {
  redirect("/admin/login");
}
