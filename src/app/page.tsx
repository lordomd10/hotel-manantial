import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Accommodations from "@/components/Accommodations";
import Gallery from "@/components/Gallery";
import Services from "@/components/Services";
import Events from "@/components/Events";
import Location from "@/components/Location";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Accommodations />
      <Gallery />
      <Services />
      <Events />
      <Location />
      <CTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
