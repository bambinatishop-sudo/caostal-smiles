/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Phone, Calendar } from "lucide-react";

export const MobileBottomBar: React.FC = () => {
  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    <div
      id="sticky-mobile-action-bar"
      className="fixed bottom-0 left-0 right-0 z-40 bg-brand-navy border-t border-brand-bone/10 py-3 px-4 shadow-xl flex items-center justify-between gap-3 lg:hidden"
    >
      {/* Call Primary Location */}
      <a
        href="tel:9107968305"
        id="mobile-bar-call-cta"
        className="flex-1 flex items-center justify-center space-x-2 py-3.5 bg-brand-teal hover:bg-brand-teal-hover text-brand-bone text-[13px] font-semibold uppercase tracking-wider rounded transition-colors duration-200"
      >
        <Phone className="h-4 w-4" />
        <span>Call (910) 796-8305</span>
      </a>

      {/* Book Online CTA */}
      <a
        href="#contact"
        onClick={handleBookClick}
        id="mobile-bar-book-cta"
        className="flex-1 flex items-center justify-center space-x-2 py-3.5 bg-brand-brass hover:bg-brand-brass-hover text-brand-bone text-[13px] font-semibold uppercase tracking-wider rounded transition-colors duration-200"
      >
        <Calendar className="h-4 w-4" />
        <span>Book Consult</span>
      </a>
    </div>
  );
};
