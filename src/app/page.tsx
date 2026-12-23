import dynamic from "next/dynamic";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/services/Services";
import { chapters, site } from "@/content/site";

const CustomerJourney = dynamic(() => import("@/components/CustomerJourney").then((m) => m.CustomerJourney));
const ContactSection = dynamic(() => import("@/components/contact/ContactSection").then((m) => m.ContactSection));
const Footer = dynamic(() => import("@/components/Footer").then((m) => m.Footer));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  description: site.description,
  telephone: site.phone.label,
  email: site.email.label,
  makesOffer: Object.values(chapters).flatMap((c) =>
    c.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.text } })),
  ),
};

export default function Home() {
  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#services" className="sr-only z-[60] rounded-full bg-soft px-5 py-3 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3">Skip to services</a>
      <Navbar />
      <main>
        <HeroSection />
        <Services />
        <CustomerJourney />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
