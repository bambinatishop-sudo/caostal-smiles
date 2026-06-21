/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, ShieldCheck, Heart, Sparkles, AlertCircle, ArrowRight, Table, Check } from "lucide-react";

export const ServicesSection: React.FC = () => {
  const services = [
    {
      id: "implants-card",
      title: "Advanced Dental Implants",
      description: "Our core specialty. Implant posts provide a lifelong base to support individual replacement crowns or sturdy multi-unit dental bridges.",
      details: ["Individual tooth implants", "All-on-X fixed arches", "Biocompatible titanium root", "Surgical precision placement"],
      highlight: true
    },
    {
      id: "cerec-card",
      title: "Same-Day CEREC® Crowns",
      description: "Skip multiple weeks of waiting and uncomfortable wet impressions. We design, mill, and bond your single crown in a single visit.",
      details: ["Milled in-house in 2 hours", "No temporary crowns needed", "3D digital oral imaging", "Extremely durable porcelain"],
      highlight: false
    },
    {
      id: "cosmetic-card",
      title: "Cosmetic & Veneers",
      description: "Redesign your smile's spacing, color, and symmetry. Dr. Colin Le designs ultra-thin custom porcelain veneers with natural depth.",
      details: ["Handcrafted porcelain veneers", "Professional medical whitening", "Gingival recontouring", "Realistic enamel shading"],
      highlight: false
    },
    {
      id: "sixmonth-card",
      title: "Six Month Smiles®",
      description: "Cosmetic clear braces that focus purely on straightening the teeth showing in your smile line, completing alignments in record time.",
      details: ["Discreet clear brackets", "Average treatment is 6 months", "Painless low-force system", "Cost-effective ortho alternative"],
      highlight: false
    },
    {
      id: "family-card",
      title: "General & Family Dentistry",
      description: "Preventative services to preserve natural smiles of all ages. Includes custom deep sanitation, examinations, and structural composite fillings.",
      details: ["Bi-annual cleanings & exams", "Composite tooth fillings", "Pediatric dental checks", "Periodontal health therapy"],
      highlight: false
    },
    {
      id: "emergency-card",
      title: "Surgical Emergency Care",
      description: "Experiencing severe toothaches, infection, or fractured jaw structures? We offer same-day urgent dentistry relief to ease pain quickly.",
      details: ["Same-day emergency exam", "Root canal therapy relieves pain", "Surgical tooth extractions", "Emergency crowns & repair"],
      highlight: false
    }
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
    <section id="services" className="py-20 bg-brand-bone border-b border-brand-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow text-brand-teal mb-3">Comprehensive Offerings</p>
            <h2 className="text-serif font-medium text-3xl sm:text-4xl md:text-5xl text-brand-navy tracking-tight leading-tight">
              Elite In-House Dental Restoration & Services
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-sm sm:text-base text-brand-navy/80 leading-relaxed font-normal">
              By investing in state-of-the-art 3D scanners and in-office milling machines, Dr. Colin Le completes <span className="font-semibold text-brand-teal">99% of all specialized procedures</span> inside our highly comfortable Wilmington offices.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((svc) => (
            <div
              key={svc.id}
              className={`rounded-lg p-8 border flex flex-col justify-between transition-all duration-300 hover:shadow-lg ${
                svc.highlight
                  ? "bg-brand-navy border-brand-navy text-brand-bone shadow-md hover:-translate-y-1"
                  : "bg-brand-cream border-brand-navy/10 text-brand-navy hover:border-brand-teal/35 hover:-translate-y-1"
              }`}
            >
              <div>
                {/* Special Tag for Highlight */}
                {svc.highlight && (
                  <span className="inline-block bg-brand-brass px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase text-brand-bone mb-4">
                    Our Priority Specialty
                  </span>
                )}
                
                <h3 className={`text-serif text-xl sm:text-2xl font-semibold mb-3 ${svc.highlight ? "text-brand-bone" : "text-brand-navy"}`}>
                  {svc.title}
                </h3>
                <p className={`text-[13px] leading-relaxed mb-6 ${svc.highlight ? "text-brand-bone/80" : "text-brand-navy/75"}`}>
                  {svc.description}
                </p>

                {/* Bullets List */}
                <div className="space-y-2.5 mb-8">
                  {svc.details.map((detail, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-[12.5px]">
                      <Check className={`h-4 w-4 shrink-0 mt-0.5 ${svc.highlight ? "text-brand-brass" : "text-brand-teal"}`} />
                      <span className={svc.highlight ? "text-brand-bone/90" : "text-brand-navy/85"}>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Link inside card */}
              <div className="pt-4 border-t border-brand-navy/5">
                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className={`inline-flex items-center text-xs font-semibold uppercase tracking-wider ${
                    svc.highlight
                      ? "text-brand-brass hover:text-brand-bone"
                      : "text-brand-teal hover:text-brand-navy"
                  } transition-colors duration-200`}
                >
                  <span>Book dental service</span>
                  <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Sedation & Technology Row Card */}
        <div className="mt-12 bg-brand-cream border border-brand-navy/10 rounded-lg p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <span className="eyebrow text-brand-teal">Anxiety-Free Dentistry</span>
            <h3 className="text-serif font-medium text-2xl text-brand-navy">Comfort First Focus with Sedation Options</h3>
            <p className="text-sm text-brand-navy/70 leading-relaxed">
              We provide customizable nitrous oxide, oral conscious sedation, and general relaxants during surgery. Dr. Le is fully trained and certified in sedation, ensuring you remain calm, perfectly comfortable, and pain-free.
            </p>
          </div>
          <div className="lg:col-span-4 text-left lg:text-right">
            <a
              href="#contact"
              onClick={handleScrollToContact}
              className="inline-flex items-center justify-center px-6 py-3.5 bg-brand-teal hover:bg-brand-teal-hover text-brand-bone text-[12.5px] font-semibold uppercase tracking-wider rounded shadow transition-all duration-300"
            >
              Schedule Consultation
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
