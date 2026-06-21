/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Plus, Minus, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "Are dental implant procedures painful?",
      answer: "The placement of dental implants is virtually painless. Dr. Colin Le, DDS delivers local anesthesia to completely numb the treatment site, meaning you will feel only a faint vibration or deep pressure. Throughout the healing process, any minor post-procedure tenderness is easily controlled with standard, over-the-counter pain relievers. We also offer fully certified dental sedation protocols to guarantee absolute comfort if you experience anxiety.",
    },
    {
      question: "What is the typical cost of dental implants in Wilmington?",
      answer: "The overall investment in dental implants depends entirely on individual factors, such as the number of teeth being replaced, remaining jawbone structure, and whether supplementary dental bone grafts are required. During your comprehensive assessment with Dr. Colin Le, we will map out an exact itemized plan with zero surprise fees. We process claims to maximize your dental insurance and offer low-interest monthly payment plans directly in-house.",
    },
    {
      question: "What permanent options are available if I am missing all my teeth?",
      answer: "Dr. Le provides full-arch restorative options, including fixed permanent bridges anchored directly onto titanium posts. Often referred to as full-mouth reconstruction or dental implant restoration, these advanced systems completely eliminate slippage, shifting, and chemical adhesives, restoring up to 90% of your native bite force compared to traditional removable plastic dentures.",
    },
    {
      question: "How long does the entire treatment and healing process take?",
      answer: "On average, the treatment is completed in stages over 3 to 6 months. This timeline allows your jawbone to securely fuse with the titanium post in a biological process called osseointegration. While this integration heals and strengthens under the gumline, Dr. Le fits you with a comfortable, natural-looking temporary restoration. You will never have to leave our offices with a missing tooth.",
    },
    {
      question: "Does Coastal Smiles accept insurance or provide financing plans?",
      answer: "Absolutely. We are highly dedicated to making elite dental care manageable in Wilmington. We accept and optimize claims for most commercial insurance carriers. For dental restorations, we work with leading low-interest credit partners like CareCredit and structure custom monthly payment systems directly through our administrative office."
    }
  ];

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-brand-bone border-b border-brand-navy/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <p className="eyebrow text-brand-teal mb-3">Clear Answers</p>
          <h2 className="text-serif font-medium text-3xl sm:text-4xl text-brand-navy tracking-tight">
            Frequently Asked Implant Questions
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-brand-navy/70 max-w-lg mx-auto">
            Review detailed clinical guidance regarding costs, pain management, diagnostics, and flexible insurance configurations.
          </p>
        </div>

        {/* Accordions list */}
        <div className="space-y-4 shadow-sm rounded-lg overflow-hidden">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-brand-navy/10 rounded-lg transition-all duration-200 overflow-hidden"
              >
                {/* Trigger button */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none focus:bg-brand-bone/20 hover:bg-brand-bone/10 transition-colors duration-150"
                  aria-expanded={isOpen}
                  id={`faq-trigger-${idx}`}
                >
                  <span className="text-sm sm:text-base font-semibold text-brand-navy text-serif pr-4 flex items-start gap-2.5">
                    <HelpCircle className="h-4.5 w-4.5 text-brand-teal shrink-0 mt-0.5" />
                    {faq.question}
                  </span>
                  <div className="shrink-0 p-1 rounded bg-brand-bone">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5 text-brand-navy" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 text-brand-navy" />
                    )}
                  </div>
                </button>

                {/* Answer block (with animated transition height in pure css/tailwind) */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[300px] border-t border-brand-navy/5" : "max-h-0"
                  }`}
                  id={`faq-answer-container-${idx}`}
                >
                  <div className="p-5 text-xs sm:text-[13.5px] text-brand-navy/80 leading-relaxed bg-brand-cream/40">
                    {faq.answer}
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
