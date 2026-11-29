import { Suspense } from "react";
import Navbar from "@/components/public/Navbar";
import Footer from "@/components/public/Footer";
import PageLoader from "@/components/shared/PageLoader";
import PublicMotionProvider from "@/components/public/PublicMotionProvider";

export default function PublicLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <PublicMotionProvider>
      <Suspense fallback={null}>
        <PageLoader />
      </Suspense>
      <Navbar />
      {children}
      <Footer />
    </PublicMotionProvider>
  );
}
