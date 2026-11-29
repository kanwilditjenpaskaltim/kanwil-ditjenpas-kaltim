import HeroSection from "@/components/public/HeroSection";
import AboutSection from "@/components/public/AboutSection";
import UPTSection from "@/components/public/UPTSection";
import NewsSection from "@/components/public/NewsSection";
import ComplaintSection from "@/components/public/ComplaintSection";

export default function HomePage() {
  return (
    <main>
        <HeroSection />
        <AboutSection />
        <UPTSection />
        <NewsSection />
        <ComplaintSection />
      </main>
  );
}
