import { createFileRoute } from "@tanstack/react-router";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { FormationsSection } from "@/components/sections/Formations";
import { TrustBar } from "@/components/sections/TrustBar";
import { Testimonials } from "@/components/sections/Testimonials";
import { Boutique } from "@/components/sections/Boutique";
import { CTABanner } from "@/components/sections/CTABanner";
import { InstagramGallery } from "@/components/sections/InstagramGallery";

export const Route = createFileRoute("/")({
 
  component: Index, 
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
      <AnnouncementBar />
      <Navbar />
      <main className="pt-16 lg:pt-20">
        <Hero />
        <FormationsSection />
        <Testimonials />
        <Boutique />
        <CTABanner />
        <InstagramGallery />
      </main>
      <Footer />
    </div>
  );
}
