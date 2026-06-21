/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Calendar, Menu, X, Star } from "lucide-react";
import { Logo } from "./Logo";

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Implants", id: "implants" },
    { name: "Services", id: "services" },
    { name: "Reviews", id: "reviews" },
    { name: "About", id: "about" },
    { name: "Locations", id: "locations" },
    { name: "Contact", id: "contact" },
  ];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      // Smooth offset scroll for the sticky header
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
    <header
      id="main-app-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-bone/95 backdrop-blur-md border-b border-brand-navy/10 py-3 shadow-md"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="focus:outline-none"
            aria-label="Coastal Smiles - Return to top"
            id="header-logo-link"
          >
            <Logo variant="color" height={40} />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Desktop Route Navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                id={`desktop-nav-${item.id}`}
                className="text-[13px] font-medium tracking-wider uppercase text-brand-navy/85 hover:text-brand-teal transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Right Header Controls (Desktop) */}
          <div className="hidden lg:flex items-center space-x-5">
            {/* Click-to-call */}
            <a
              href="tel:9107968305"
              id="header-phone-cta"
              className="flex items-center space-x-2 text-brand-navy text-[14px] font-semibold hover:text-brand-teal transition-colors duration-200"
              title="Call Monkey Junction Office"
            >
              <div className="bg-brand-teal/10 p-2 rounded-full">
                <Phone className="h-4 w-4 text-brand-teal" />
              </div>
              <div className="text-left">
                <span className="block text-[10px] uppercase tracking-widest text-brand-teal/80 font-bold leading-none">Monkey Junction</span>
                <span className="text-[14px] font-bold">(910) 796-8305</span>
              </div>
            </a>

            {/* Book consultation CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("contact");
              }}
              id="header-book-cta"
              className="inline-flex items-center justify-center px-5 py-2.5 bg-brand-brass hover:bg-brand-brass-hover text-brand-bone text-[13px] font-medium tracking-wider uppercase rounded shadow-sm hover:shadow-md transition-all duration-300 translate-y-0 hover:-translate-y-[2px]"
            >
              <Calendar className="mr-2 h-4 w-4" />
              Book Consultation
            </a>
          </div>

          {/* Mobile hamburger trigger */}
          <div className="flex items-center lg:hidden space-x-4">
            <a
              href="tel:9107968305"
              id="header-mobile-phone-trigger"
              className="bg-brand-teal/10 p-2 rounded-full"
              aria-label="Call Monkey Junction"
            >
              <Phone className="h-5 w-5 text-brand-teal" />
            </a>
            
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-nav-toggle-button"
              className="p-2 text-brand-navy hover:text-brand-teal focus:outline-none"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer (AnimatePresence) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-brand-bone/98 border-b border-brand-navy/10 overflow-hidden"
            id="mobile-nav-panel"
          >
            <div className="px-4 pt-4 pb-6 space-y-4 shadow-inner">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.id);
                  }}
                  id={`mobile-nav-${item.id}`}
                  className="block px-3 py-2.5 rounded text-base font-medium text-brand-navy hover:bg-brand-teal/5 hover:text-brand-teal transition-all duration-200"
                >
                  {item.name}
                </a>
              ))}
              
              {/* Divider */}
              <div className="border-t border-brand-navy/10 my-4 pt-4 space-y-4">
                <div className="grid grid-cols-2 gap-3 px-3">
                  <a
                    href="tel:9107968305"
                    id="mobile-nav-call-mj"
                    className="flex flex-col items-center p-3 bg-white border border-brand-navy/5 rounded text-center"
                  >
                    <span className="text-[9px] uppercase tracking-wider text-brand-teal font-bold mb-1">Monkey Junction</span>
                    <span className="text-[13px] font-bold text-brand-navy">(910) 796-8305</span>
                  </a>
                  <a
                    href="tel:9108597017"
                    id="mobile-nav-call-cr"
                    className="flex flex-col items-center p-3 bg-white border border-brand-navy/5 rounded text-center"
                  >
                    <span className="text-[9px] uppercase tracking-wider text-brand-teal font-bold mb-1">College Road (New)</span>
                    <span className="text-[13px] font-bold text-brand-navy">(910) 859-7017</span>
                  </a>
                </div>

                <div className="px-3">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick("contact");
                    }}
                    id="mobile-nav-book-consult"
                    className="w-full flex items-center justify-center py-3 bg-brand-brass hover:bg-brand-brass-hover text-brand-bone font-medium tracking-wider uppercase rounded shadow-sm text-[13px]"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    Book Free Consultation
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
