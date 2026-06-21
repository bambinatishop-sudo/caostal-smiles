/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, ShieldCheck, Heart, Sparkles, AlertCircle, ArrowRight, Table } from "lucide-react";

export const ImplantSection: React.FC = () => {
  const steps = [
    {
      number: "01",
      title: "Comprehensive Assessment",
      description: "Dr. Colin Le, DDS conducts digital 3D CT scans to map secure bone depth and plan precision placement for your new smile in Wilmington.",
    },
    {
      number: "02",
      title: "Precision Placement",
      description: "Under high-comfort local anesthesia or sedation, the medical-grade titanium post is placed directly into the jawbone, acting as a sturdy root.",
    },
    {
      number: "03",
      title: "Natural Healing Integration",
      description: "Over 3 to 6 months, the implant safely fuses with your natural bone in a biological process called osseointegration, establishing solid security.",
    },
    {
      number: "04",
      title: "Custom Crown Design",
      description: "Our team designs and secures your final porcelain restoration—identical in feel, bite, and shade to natural teeth.",
    },
  ];

  const categories = [
    {
      title: "Single-Tooth Replacement",
      tagline: "Uncompromising stability mapping",
      description: "Replace a single missing tooth without affecting or grinding down adjacent healthy teeth. Includes a single titanium implant post topped with an handcrafted crown.",
      benefits: "Preserves natural tooth structure · Prevents shifts",
    },
    {
      title: "Multiple Teeth & Bridges",
      tagline: "Natural span restorations",
      description: "Anchor multiple teeth or customized dental bridges with strategically placed implants, omitting the need for dynamic partial dentures.",
      benefits: "Strong bite force restoration · No dental slipping",
    },
    {
      title: "Full-Arch Rejuvenation",
      tagline: "Full mouth permanent restoration",
      description: "Restore an entire upper or lower arch using securely fixed permanent implant bridges. Designed for unmatched bite power and structural facial lift.",
      benefits: "90% native chew restoration · Permanent structure",
    },
  ];

  const handleScrollToContact = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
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
    <section id="implants" className="py-20 bg-brand-cream border-b border-brand-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow and Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="eyebrow text-brand-teal mb-3">Priority Specialization</p>
          <h2 className="text-serif font-medium text-3xl sm:text-4xl md:text-5xl text-brand-navy tracking-tight leading-tight">
            Premium Dental Implants in Wilmington, NC
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-navy/80 font-normal leading-relaxed">
            Restore confidence, appearance, and your original bite power with Dr. Colin Le's permanent, bio-compatible dental implants. 99% of procedures are performed safely in-house.
          </p>
        </div>

        {/* Lead Reviews: Stephen S. & William B. */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Stephen S. */}
          <div className="bg-brand-bone/50 border border-brand-brass/10 rounded-lg p-8 relative shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex text-brand-brass mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-current" />
              ))}
            </div>
            <p className="text-[15px] italic text-brand-navy/95 leading-relaxed font-serif mb-6">
              "Called on a Sunday with severe tooth pain — Dr. Le called back within the hour, saw me next day, removed the tooth and abscess, and prepared the site for an implant. Best service ever."
            </p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-brand-navy/10">
              <div>
                <span className="block font-bold text-sm text-brand-navy">Stephen S.</span>
                <span className="block text-[10px] uppercase tracking-wider text-brand-teal font-medium">Implant Care Patient</span>
              </div>
              <span className="text-[11px] font-mono text-brand-navy/50">Verified Google Review</span>
            </div>
          </div>

          {/* William B. */}
          <div className="bg-brand-bone/50 border border-brand-brass/10 rounded-lg p-8 relative shadow-sm hover:shadow-md transition-all duration-300">
            <div className="flex text-brand-brass mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4.5 w-4.5 fill-current" />
              ))}
            </div>
            <p className="text-[15px] italic text-brand-navy/95 leading-relaxed font-serif mb-6">
              "Emergency with an old implant crown; seen the same afternoon and Dr. Le salvaged and reattached it. Staff courteous and efficient."
            </p>
            <div className="flex items-center justify-between mt-auto pt-4 border-t border-brand-navy/10">
              <div>
                <span className="block font-bold text-sm text-brand-navy">William B.</span>
                <span className="block text-[10px] uppercase tracking-wider text-brand-teal font-medium">Emergency Implant Care</span>
              </div>
              <span className="text-[11px] font-mono text-brand-navy/50">Verified Google Review</span>
            </div>
          </div>

        </div>

        {/* 3 Categories Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-white border border-brand-navy/5 rounded-lg p-8 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-brand-teal/20 transition-all duration-300"
            >
              <div>
                <span className="text-[11px] eyebrow text-brand-teal font-bold mb-2 block">{cat.tagline}</span>
                <h3 className="text-serif text-xl sm:text-2xl font-medium text-brand-navy mb-4">{cat.title}</h3>
                <p className="text-[13.5px] text-brand-navy/80 leading-relaxed mb-6">{cat.description}</p>
              </div>
              <div className="pt-4 border-t border-brand-navy/5">
                <span className="block text-[10px] uppercase tracking-wider text-brand-navy/55 font-bold mb-1">Key Results:</span>
                <p className="text-[12px] font-medium text-brand-teal/90">{cat.benefits}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Implant Process Timeline */}
        <div className="mb-20">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="eyebrow text-brand-teal block mb-2">Our Process</span>
            <h3 className="text-serif text-2xl sm:text-3xl font-medium text-brand-navy">How Your Smile is Rebuilt</h3>
            <p className="text-sm text-brand-navy/70 mt-3">We guide you with premium care, complete clinical expertise, and precision safety protocols.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative group">
                <div className="bg-brand-bone/35 border border-brand-navy/5 p-6 rounded-lg h-full transition-all duration-300 hover:bg-white hover:shadow-sm">
                  <span className="block font-mono text-3xl font-bold text-brand-brass/25 group-hover:text-brand-brass transition-colors duration-300 mb-4">{step.number}</span>
                  <h4 className="text-serif font-semibold text-base text-brand-navy mb-2">{step.title}</h4>
                  <p className="text-[12.5px] text-brand-navy/75 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits Grid + Call to Action box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-brand-navy text-brand-bone rounded-lg p-8 sm:p-12">
          
          <div className="lg:col-span-7 space-y-6">
            <span className="eyebrow text-brand-brass">The Implants Choice</span>
            <h3 className="text-serif text-3xl font-medium tracking-tight">The ultimate investment in your long-term wellness</h3>
            <p className="text-sm text-brand-bone/80 leading-relaxed">
              Dental implants are the only restoration method that preserves adjacent teeth structures and actively stimulates jawbone growth. This prevents natural bone degradation and maintains a youthful, structural facial appearance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start space-x-3">
                <ShieldCheck className="h-5 w-5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-[13.5px]">Premium Longevity</span>
                  <p className="text-[11.5px] text-brand-bone/70 mt-0.5">Built to last a lifetime with proper clinical upkeep.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Heart className="h-5 w-5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-[13.5px]">Biocompatible Titanium</span>
                  <p className="text-[11.5px] text-brand-bone/70 mt-0.5">Perfect bone fusion without rejection risks.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Sparkles className="h-5 w-5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-[13.5px]">Natural Aesthetics</span>
                  <p className="text-[11.5px] text-brand-bone/70 mt-0.5">Handcrafted shadings matching your remaining teeth.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-brand-brass shrink-0 mt-0.5" />
                <div>
                  <span className="block font-semibold text-[13.5px]">Restore Bite Power</span>
                  <p className="text-[11.5px] text-brand-bone/70 mt-0.5">Eat and chew all your favorite foods beautifully.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-lg p-6 sm:p-8 space-y-6 self-stretch flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-brand-brass">Flexible Payment Notes</span>
              <h4 className="text-serif font-medium text-lg mt-1 text-white">Financing Plan Support</h4>
              <p className="text-[12.5px] text-brand-bone/75 leading-relaxed mt-2">
                We work diligently with you to maximize your clinical insurance coverage benefits in Wilmington. Low monthly payment options are available through reputable dental finance services.
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-4">
              <button
                onClick={handleScrollToContact}
                className="w-full inline-flex items-center justify-center py-3 bg-brand-brass hover:bg-brand-brass-hover text-brand-bone font-medium tracking-wider uppercase rounded shadow transition-colors duration-200 text-[12.5px]"
              >
                Book Dental Implant Consultation
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
              <span className="block text-center text-[11px] text-brand-bone/50">99% of procedures completed in-house under Dr. Le</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
