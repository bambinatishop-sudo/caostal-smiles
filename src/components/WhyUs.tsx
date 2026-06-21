/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Coffee, ShieldCheck, Cpu, CreditCard, Sparkles, MapPin } from "lucide-react";

export const WhyUs: React.FC = () => {
  const features = [
    {
      icon: <Coffee className="h-6 w-6 text-brand-teal" />,
      title: "Comfort-First Patient Experience",
      subtitle: "A relaxing, premium atmosphere",
      description: "From our warm bone-and-wood lounge spaces to heated treatment chairs and noise-canceling headphones, we have redesigned dental visits to feel like a premium health boutique. Dental anxiety is met with gentle, certified sedation solutions, ensuring painless completions.",
      bullets: ["Certified nitrous & oral sedation", "Noise-canceling audio options", "Warm patient blankets", "Gentle, compassionate technique"]
    },
    {
      icon: <Cpu className="h-6 w-6 text-brand-teal" />,
      title: "State-of-the-Art Modern Technology",
      subtitle: "99% Of All Dental Work Performed In-House",
      description: "By skipping external corporate labs, we avoid treatment delays. Our in-house equipment includes high-precision 3D cone beam CT loaders and CEREC mills, which translate to single-visit crown completions and incredibly precise implant depth coordinates.",
      bullets: ["Ultra-low radiation 3D digital imaging", "Precision digital CAD/CAM mills", "Computer-guided implant surgery", "Virtually zero temporary crowns required"]
    },
    {
      icon: <CreditCard className="h-6 w-6 text-brand-teal" />,
      title: "Double Clinics & Flexible Finance",
      subtitle: "Wilmington's accessible dental family",
      description: "With both our Monkey Junction and recently opened College Road clinics, we provide two convenient locations that accept most standard insurance networks. To lower initial investments, we orchestrate zero-interest monthly payment plans directly in-house.",
      bullets: ["Monkey Junction and College Road (New)", "Both locations open and active", "In-office dental payment plans", "Major insurance maximizes validated"]
    }
  ];

  return (
    <section id="why-us" className="py-20 bg-brand-cream border-b border-brand-navy/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
          <p className="eyebrow text-brand-teal mb-3">The Practice Standard</p>
          <h2 className="text-serif font-medium text-3xl sm:text-4xl md:text-5xl text-brand-navy tracking-tight">
            Why Coastal Smiles Restructures Your Care
          </h2>
          <p className="mt-4 text-base sm:text-lg text-brand-navy/75 leading-relaxed">
            By combining high-caliber materials, advanced dental technology, and custom comfort details, Dr. Colin Le coordinates a healthcare experience focused entirely on the patient.
          </p>
        </div>

        {/* Feature Rows */}
        <div className="space-y-24">
          {features.map((feat, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
              >
                {/* Content Side */}
                <div className={`lg:col-span-6 space-y-6 ${!isEven ? "lg:order-last" : ""}`}>
                  <div className="bg-brand-bone/45 p-3.5 rounded-full inline-block">
                    {feat.icon}
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-brand-brass font-bold mb-1">{feat.subtitle}</span>
                    <h3 className="text-serif text-2xl sm:text-3xl font-semibold text-brand-navy">{feat.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-brand-navy/85 leading-relaxed font-normal">
                    {feat.description}
                  </p>

                  {/* Bullet Highlights */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4 border-t border-brand-navy/5">
                    {feat.bullets.map((bullet, bidx) => (
                      <div key={bidx} className="flex items-center space-x-2.5 text-[12.5px] font-semibold text-brand-navy/90">
                        <div className="h-1.5 w-1.5 rounded-full bg-brand-brass shrink-0"></div>
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative Visual Frame Side */}
                <div className={`lg:col-span-6 ${isEven ? "lg:pl-8" : "lg:pr-8"}`}>
                  <div className="relative group">
                    {/* Shadow overlay block */}
                    <div className="absolute inset-0 bg-brand-brass opacity-5 rounded-lg -rotate-1 lg:scale-105 group-hover:rotate-0 transition-transform duration-300"></div>
                    
                    {/* Visual container block */}
                    <div className="relative bg-white border border-brand-navy/10 rounded-lg p-8 sm:p-10 shadow-sm hover:shadow-md transition-all duration-300">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-brand-teal/80">Clinical Standard</span>
                      <h4 className="text-serif font-semibold text-xl text-brand-navy mt-1.5 mb-4">Uncompromising dental precision</h4>
                      <p className="text-xs text-brand-navy/70 leading-relaxed">
                        At Coastal Smiles, we hold ourselves to rigorous standards. Your restoration is modeled using our medical visualizers, and customized to perfection down to the millimeter.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        <span className="bg-brand-bone text-[10px] font-bold text-brand-navy/85 px-3 py-1 rounded-full border border-brand-navy/5">Precision Fit</span>
                        <span className="bg-brand-bone text-[10px] font-bold text-brand-navy/85 px-3 py-1 rounded-full border border-brand-navy/5">Biocompatible</span>
                        <span className="bg-brand-bone text-[10px] font-bold text-brand-navy/85 px-3 py-1 rounded-full border border-brand-navy/5">Comfort Verified</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
