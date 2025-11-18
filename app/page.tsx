import { Hero } from "@/components/Hero";
import { NavBar } from "@/components/NavBar";
import { Legacy } from "@/components/Legacy";
import { Rituals } from "@/components/Rituals";
import { Darshan } from "@/components/Darshan";
import { Experiences } from "@/components/Experiences";
import { PoojaBooking } from "@/components/PoojaBooking";
import { Testimonials } from "@/components/Testimonials";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <NavBar />
      <Hero />
      <div className="section-divider"></div>
      <Legacy />
      <div className="section-divider"></div>
      <Darshan />
      <div className="section-divider"></div>
      <Rituals />
      <div className="section-divider"></div>
      <Experiences />
      <div className="section-divider"></div>
      <Testimonials />
      <div className="section-divider"></div>
      <PoojaBooking />
      <div className="section-divider"></div>
      <FAQ />
      <div className="section-divider"></div>
      <Contact />
      <Footer />
    </main>
  );
}
