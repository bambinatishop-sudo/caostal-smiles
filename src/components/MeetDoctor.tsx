/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, Award, ShieldCheck, CheckCircle2, Bookmark } from "lucide-react";

export const MeetDoctor: React.FC = () => {
  // Exact path of the custom portrait generated earlier in this execution
  const doctorImg = "/src/assets/images/dr_colin_le_1782046748452.jpg";

  const credentials = [
    {
      title: "Doctor of Dental Surgery (DDS)",
      source: "Indiana University School of Dentistry",
      details: "Comprehensive clinical training focusing on state-of-the-art prosthetic crown systems and surgical implant procedures.",
    },
    {
      title: "Board Certified General Dentist",
      source: "North Carolina State Board of Dental Examiners",
      details: "Adheres perfectly to rigorous state health standards, continuous clinical evaluations, and professional updates.",
    },
    {
      title: "Active Board Member",
      source: "American Dental Association (ADA) & NC Dental Society",
      details: "Collaborating with national committees to maintain innovative treatment standards and patient advocacy protocols.",
    },
  ];

  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      const headerOffset = 88;
      const elementPosition = contactSection.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="about" className="py-20 bg-brand-bone border-b border-brand-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Photo Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-sm sm:max-w-md lg:max-w-none w-full">
              {/* Gold double frames behind */}
              <div className="absolute -inset-3 border border-brand-brass/25 rounded-lg translate-x-2 translate-y-2 pointer-events-none"></div>
              <div className="absolute -inset-3 border border-brand-brass/10 rounded-lg -translate-x-1.5 -translate-y-1.5 pointer-events-none"></div>
              
              {/* Doctor Portrait Image */}
              <div className="relative rounded-lg overflow-hidden shadow-2xl border-4 border-white bg-brand-navy aspect-[3/4]">
                <img
                  src={doctorImg}
                  alt="Dr. Colin Le, DDS - Friendly lead restorative dentist at Coastal Smiles in Wilmington, NC"
                  className="w-full h-full object-cover rounded-sm filter brightness-[1.02]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating reviews badge onto the photo representing authority */}
                <div className="absolute bottom-4 left-4 right-4 bg-brand-navy/90 backdrop-blur-md text-brand-bone p-4 rounded border border-brand-brass/25 flex items-center justify-between shadow-lg">
                  <div>
                    <span className="block font-serif text-sm font-bold text-brand-bone">Dr. Colin Le, DDS</span>
                    <span className="block text-[10px] tracking-wider uppercase text-brand-brass font-bold leading-none mt-1">Lead Restorative Dentist</span>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex text-brand-brass scale-90 origin-right">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] text-brand-bone/70 mt-1 font-semibold">4.8 ★ Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: warm biography & Credentials */}
          <div className="lg:col-span-7 space-y-8 lg:pl-4">
            
            <div className="space-y-3">
              <span className="eyebrow text-brand-teal">Meet Your Dentist</span>
              <h2 className="text-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-brand-navy">
                Dr. Colin Le, DDS
              </h2>
              <span className="block text-serif italic text-brand-teal font-medium text-lg leading-snug">
                "Restoring standard dental health means restoring original facial wellness."
              </span>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-brand-navy/85 leading-relaxed font-normal">
              <p>
                Dr. Colin Le, DDS is a compassionate, highly skilled clinician dedicated to providing exquisite restorative and cosmetic dentistry to patients across Wilmington. He believes that outstanding healthcare requires a perfect synthesis of clinical evidence, modern equipment, and a deeply comfortable clinical setting.
              </p>
              <p>
                As a graduate of the prestigious <strong>Indiana University School of Dentistry</strong>, Dr. Le has spent his career refining pain-free dental implant placement protocols, CEREC same-day crown configurations, and sedation dentistry techniques. His conservative dental style ensures you only receive the precise care you truly need to restore natural confidence.
              </p>
            </div>

            {/* List credentials */}
            <div className="space-y-4 pt-6 border-t border-brand-navy/10">
              <h3 className="text-serif font-semibold text-lg text-brand-navy flex items-center gap-2">
                <Award className="h-5 w-5 text-brand-brass" /> Professional Background
              </h3>
              
              <div className="space-y-4">
                {credentials.map((cred, i) => (
                  <div key={i} className="flex gap-3">
                    <CheckCircle2 className="h-4.5 w-4.5 text-brand-teal shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-brand-navy tracking-wide block uppercase">{cred.title}</span>
                      <span className="text-xs font-semibold text-brand-teal block italic mt-0.5">{cred.source}</span>
                      <p className="text-xs text-brand-navy/70 leading-relaxed mt-1">{cred.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Book consult inline anchor link */}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={handleScrollToContact}
                className="inline-flex items-center justify-center px-6 py-3 bg-brand-brass hover:bg-brand-brass-hover text-brand-bone text-[12.5px] font-semibold uppercase tracking-wider rounded transition-all duration-300"
              >
                Book consultation with Dr. Le
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
