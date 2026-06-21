/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Phone, MapPin, Mail, Clock, Accessibility, Star, ArrowUp } from "lucide-react";
import { Logo } from "./Logo";

export const Footer: React.FC = () => {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 88;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <footer id="app-master-footer" className="bg-brand-navy text-brand-bone border-t border-brand-brass/10 pt-16 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top footer row: logo & summary stats */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-12 border-b border-white/10">
          <div>
            <a href="#top" onClick={handleScrollToTop} aria-label="Return to landing page top">
              <Logo variant="light" height={42} />
            </a>
            <p className="text-xs text-brand-bone/60 mt-3 max-w-sm">
              Premium, client-centered general, cosmetic, and surgical implant dentistry under lead clinician Dr. Colin Le, DDS.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2 text-left md:text-right">
            <span className="text-xs uppercase tracking-widest text-brand-brass font-bold">Uncompromising Quality</span>
            <div className="flex items-center text-brand-brass gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
              <span className="text-serif font-bold text-sm text-brand-bone ml-1">4.8 ★ Score</span>
            </div>
            <span className="text-[10.5px] text-brand-bone/50">Based on 528 verified client Google contributions</span>
          </div>
        </div>

        {/* Middle Footer Grid: Links, Locations NAP, and Office Hours */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-12 border-b border-white/10 text-xs sm:text-[13px]">
          
          {/* Quick links block (4 columns) */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-teal/80">Menu Directory</span>
            <ul className="space-y-3 font-semibold text-brand-bone/85">
              <li>
                <a href="#top" onClick={handleScrollToTop} className="hover:text-brand-brass transition-colors duration-150">
                  Top / Booking Portal
                </a>
              </li>
              <li>
                <a href="#implants" onClick={(e) => handleNavClick(e, "implants")} className="hover:text-brand-brass transition-colors duration-150">
                  Dental Implants Specialty
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => handleNavClick(e, "services")} className="hover:text-brand-brass transition-colors duration-150">
                  Elite In-House Services
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => handleNavClick(e, "about")} className="hover:text-brand-brass transition-colors duration-150">
                  Meet Dr. Colin Le, DDS
                </a>
              </li>
              <li>
                <a href="#reviews" onClick={(e) => handleNavClick(e, "reviews")} className="hover:text-brand-brass transition-colors duration-150">
                  Verified Google Reviews
                </a>
              </li>
              <li>
                <a href="#locations" onClick={(e) => handleNavClick(e, "locations")} className="hover:text-brand-brass transition-colors duration-150">
                  Wilmington Clinic Card Maps
                </a>
              </li>
            </ul>
          </div>

          {/* Location 1: Monkey Junction NAP (4 columns) */}
          <div className="lg:col-span-4 space-y-4">
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-teal/80">Monkey Junction Practice</span>
            
            <div className="space-y-4 text-brand-bone/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Office Location</span>
                  <span className="block mt-0.5">6419 Carolina Beach Rd, Ste E<br />Wilmington, NC 28412</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Phone className="h-4.5 w-4.5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Call Registration</span>
                  <a href="tel:9107968305" className="text-white hover:text-brand-brass font-bold transition-colors duration-150 mt-0.5 block">
                    (910) 796-8305
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Clock className="h-4.5 w-4.5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Hours of Care</span>
                  <span className="block text-[11px] mt-0.5 text-brand-bone/60">Mon-Thu: 8am-5pm | Fri: 8am-2pm</span>
                </div>
              </div>
            </div>
          </div>

          {/* Location 2: College Road NAP (5 columns) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-teal/80">College Road Practice</span>
              <span className="bg-brand-brass/25 border border-brand-brass/45 text-brand-brass text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded">
                Newly Opened
              </span>
            </div>

            <div className="space-y-4 text-brand-bone/80">
              <div className="flex items-start space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Office Location</span>
                  <span className="block mt-0.5">311 S. College Rd, Ste 120<br />Wilmington, NC 28403</span>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Phone className="h-4.5 w-4.5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Call Registration</span>
                  <a href="tel:9108597017" className="text-white hover:text-brand-brass font-bold transition-colors duration-150 mt-0.5 block">
                    (910) 859-7017
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Clock className="h-4.5 w-4.5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-bold text-white">Hours of Care</span>
                  <span className="block text-[11px] mt-0.5 text-brand-bone/60">Mon-Thu: 8am-5pm | Fri: 8am-2pm</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Accessibility & Disclaimer Row */}
        <div className="py-8 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 flex items-start space-x-3 text-brand-bone/60 text-xs leading-relaxed">
            <Accessibility className="h-6 w-6 text-brand-brass shrink-0 mt-0.5" />
            <p>
              <strong className="text-white">Accessibility Standard Policy Statement:</strong> Coastal Smiles Family Dentistry is committed to digital accessibility. We continuously audit our applications and visual assets to ensure they conform fully to the World Wide Web Consortium (W3C) Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards. Contact us at <a href="mailto:info@coastal-smiles.com" className="underline text-brand-brass">info@coastal-smiles.com</a> for immediate accommodation.
            </p>
          </div>
          
          {/* Back to top click */}
          <div className="lg:col-span-4 text-left lg:text-right">
            <a
              href="#top"
              onClick={handleScrollToTop}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-brass uppercase tracking-wider hover:text-white transition-colors duration-150"
            >
              Back to Top
              <ArrowUp className="h-4 w-4 bg-white/5 p-1 rounded-full border border-white/10" />
            </a>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-brand-bone/50 text-center sm:text-left gap-4">
          <div>
            <span>© {new Date().getFullYear()} Coastal Smiles Family Dentistry. Dr. Colin Le, DDS. All rights reserved. Registered Wilmington, NC General and Prosthetic Dentistry.</span>
          </div>
          <div className="flex gap-4">
            <a href="#contact" onClick={(e) => handleNavClick(e, "contact")} className="hover:underline">Appointments</a>
            <span className="text-white/20">|</span>
            <a href="#faq" className="hover:underline">Patient Privacy</a>
            <span className="text-white/20">|</span>
            <a href="#locations" onClick={(e) => handleNavClick(e, "locations")} className="hover:underline">NAP Locations Map</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
