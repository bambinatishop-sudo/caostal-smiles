/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { ImplantSection } from "./components/ImplantSection";
import { ServicesSection } from "./components/ServicesSection";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { WhyUs } from "./components/WhyUs";
import { MeetDoctor } from "./components/MeetDoctor";
import { Reviews } from "./components/Reviews";
import { FAQ } from "./components/FAQ";
import { Locations } from "./components/Locations";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { MobileBottomBar } from "./components/MobileBottomBar";

export default function App() {
  
  useEffect(() => {
    // Dynamic tab title update
    document.title = "Dental Implants Wilmington | Coastal Smiles Family Dentistry";
  }, []);

  // Structural LocalBusiness & Dentist JSON-LD Schemas (Wilmington NC)
  const dentistSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Dentist",
        "@id": "https://coastal-smiles.com/#dentist-monkey-junction",
        "name": "Coastal Smiles Family Dentistry - Monkey Junction",
        "image": "https://picsum.photos/seed/dentalsmileafter/1000/600",
        "telephone": "(910) 796-8305",
        "email": "info@coastal-smiles.com",
        "priceRange": "$$",
        "url": "https://coastal-smiles.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "6419 Carolina Beach Rd, Ste E",
          "addressLocality": "Wilmington",
          "addressRegion": "NC",
          "postalCode": "28412",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 34.122176,
          "longitude": -77.896791
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
            "opens": "08:00",
            "closes": "17:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Friday",
            "opens": "08:00",
            "closes": "14:00"
          }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "American Dental Association"
          },
          {
            "@type": "Organization",
            "name": "North Carolina Dental Society"
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "528"
        }
      },
      {
        "@type": "Dentist",
        "@id": "https://coastal-smiles.com/#dentist-college-road",
        "name": "Coastal Smiles Family Dentistry - College Road",
        "image": "https://picsum.photos/seed/dentalsmileafter/1000/600",
        "telephone": "(910) 859-7017",
        "email": "info@coastal-smiles.com",
        "priceRange": "$$",
        "url": "https://coastal-smiles.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "311 S. College Rd, Ste 120",
          "addressLocality": "Wilmington",
          "addressRegion": "NC",
          "postalCode": "28403",
          "addressCountry": "US"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 34.221575,
          "longitude": -77.888746
        },
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
            "opens": "08:00",
            "closes": "17:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": "Friday",
            "opens": "08:00",
            "closes": "14:00"
          }
        ],
        "memberOf": [
          {
            "@type": "Organization",
            "name": "American Dental Association"
          },
          {
            "@type": "Organization",
            "name": "North Carolina Dental Society"
          }
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "reviewCount": "528"
        }
      }
    ]
  };

  // Structural FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Are dental implant procedures painful?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The placement of dental implants is virtually painless. Dr. Colin Le, DDS delivers local anesthesia to completely numb the treatment site, meaning you will feel only a faint vibration or pressure. Dr. Le is also certified to offer dental sedation to maximize comfort."
        }
      },
      {
        "@type": "Question",
        "name": "What is the typical cost of dental implants in Wilmington?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "The overall investment in dental implants depends on individual factors, such as remaining jawbone structure and supplementary grafts. During your treatment planning session with Dr. Colin Le, we provide an exact breakdown with no surprise fees. We offer zero-interest financing options and maximize insurance coverage."
        }
      },
      {
        "@type": "Question",
        "name": "What permanent options are available if I am missing all my teeth?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Dr. Le provides fixed permanent arch restorations secured directly onto dental implants. Often called dental implant reconstruction, these systems omit slippery plates and chemical adhesives, restoring 90% of native bite force."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-brand-bone text-brand-navy selection:bg-brand-teal selection:text-brand-bone">
      {/* Dynamic JSON-LD SEO Injectors */}
      <script type="application/ld+json">
        {JSON.stringify(dentistSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>

      {/* Primary Sticky Header Nav */}
      <Header />

      {/* Page Sections */}
      <main id="app-main-content">
        
        {/* Section 1: Hero Viewport */}
        <Hero />

        {/* Section 2: Understated Reputation Trust bar */}
        <TrustBar />

        {/* Section 3: Dental Implants core details ( Stephen S. & William B. Reviews attached) */}
        <ImplantSection />

        {/* Section 4: Specialty Grid */}
        <ServicesSection />

        {/* Section 5: Before and After drag separator */}
        <BeforeAfterSlider />

        {/* Section 6: Comfort-tech highlights rows */}
        <WhyUs />

        {/* Section 7: Dr. Colin Le biography */}
        <MeetDoctor />

        {/* Section 8: Patient Voice testimonies */}
        <Reviews />

        {/* Section 9: FAQ accordions */}
        <FAQ />

        {/* Section 10: Two Wilmington office layout */}
        <Locations />

        {/* Section 11: Contact booking card */}
        <ContactSection />

      </main>

      {/* Global Footer (NAP metrics & legal accessibility directive) */}
      <Footer />

      {/* Mobile-only persistent Call & Booking shortcuts */}
      <MobileBottomBar />
    </div>
  );
}

