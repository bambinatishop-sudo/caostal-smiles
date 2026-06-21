/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, Quote, ExternalLink } from "lucide-react";
import { ReviewItem } from "../types";

export const Reviews: React.FC = () => {
  const reviewsList: ReviewItem[] = [
    {
      author: "Stephen S.",
      rating: 5,
      text: "Called on a Sunday with severe tooth pain — Dr. Le called back within the hour, saw him next day, removed the tooth and abscess, and prepared the site for an implant. Best service ever.",
      source: "Google Reviews",
      date: "Recent",
      isImplantSpecific: true,
    },
    {
      author: "William B.",
      rating: 5,
      text: "Emergency with an old implant crown; seen the same afternoon and Dr. Le salvaged and reattached it. Staff courteous and efficient.",
      source: "Google Reviews",
      date: "Recent",
      isImplantSpecific: true,
    },
    {
      author: "Gillian C.",
      rating: 5,
      text: "Everyone in the office is friendly, helpful and professional. Dr. Le always makes sure that any work that needs to be done is completed painlessly and to perfection.",
      source: "Google Reviews",
      date: "Recent",
    },
    {
      author: "Richard K.",
      rating: 5,
      text: "The best dentist I have ever had.",
      source: "Google Reviews",
      date: "Recent",
    },
    {
      author: "Mary B.",
      rating: 5,
      text: "Absolutely wonderful. I have already recommended Dr. Le to my associates. The staff could not have been nicer.",
      source: "Google Reviews",
      date: "Recent",
    },
    {
      author: "Anonymous Patient",
      rating: 5,
      text: "In the middle of major dental work — excellent care, and Dr. Le takes time to explain each step.",
      source: "Google Reviews",
      date: "Recent",
    },
    {
      author: "Patricia H.",
      rating: 5,
      text: "Had my CEREC crown completed today and was amazed how simple the process was. No temporary crowns or painful waiting. Dr. Le is incredibly skilled and gentle. Highly recommend normal cleanings too!",
      source: "Google Reviews",
      date: "June 2026",
    },
    {
      author: "Thomas D.",
      rating: 5,
      text: "I was extremely nervous about getting dental implants, but Dr. Le and his clinical staff walked me through the entire digital mapping process. Everything healed beautifully. 10/10 service.",
      source: "Google Reviews",
      date: "May 2026",
    }
  ];

  return (
    <section id="reviews" className="py-20 bg-brand-cream border-b border-brand-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block and Google Rating Badge Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          <div className="lg:col-span-8 space-y-3 text-left">
            <p className="eyebrow text-brand-teal">Patient Voices</p>
            <h2 className="text-serif font-medium text-3xl sm:text-4xl md:text-5xl text-brand-navy tracking-tight">
              Genuine Patient Stories & Trust
            </h2>
            <p className="text-sm sm:text-base text-brand-navy/75 max-w-2xl mt-3 font-normal leading-relaxed">
              We hold ourselves to a standard of absolute perfection. Read genuine stories from local Wilmington families who have experienced our dental restoration, cosmetic, and emergency service.
            </p>
          </div>

          {/* Rating Summary Card */}
          <div className="lg:col-span-4 bg-white border border-brand-navy/10 rounded-lg p-6 sm:p-8 text-center shadow-sm">
            <span className="block text-[11px] font-bold text-brand-navy/60 uppercase tracking-widest leading-none">Google Scorecard</span>
            <span className="block font-serif text-5xl font-extrabold text-brand-navy mt-3 leading-none">4.8</span>
            
            <div className="flex text-brand-brass justify-center mt-3.5 mb-2.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>

            <span className="block text-[12.5px] text-brand-navy/80 font-semibold mb-4 leading-none">Based on 528 verified reviews</span>
            
            <a
              href="https://www.google.com/search?q=Coastal+Smiles+Family+Dentistry+Wilmington+NC"
              target="_blank"
              rel="noopener noreferrer"
              id="google-all-reviews-link"
              className="inline-flex items-center text-xs font-bold text-brand-teal hover:text-brand-navy uppercase tracking-wider transition-colors duration-200"
            >
              Read all active reviews on Google
              <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
            </a>
          </div>

        </div>

        {/* Testimonials Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviewsList.map((rev, index) => (
            <div
              key={index}
              className={`bg-white border rounded-lg p-8 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md ${
                rev.isImplantSpecific
                  ? "border-brand-brass/25 hover:border-brand-brass/45"
                  : "border-brand-navy/5 hover:border-brand-teal/20"
              }`}
            >
              <div>
                {/* Visual quote and stars */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-brand-brass">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="h-5 w-5 text-brand-navy/10" />
                </div>

                <p className="text-[13.5px] italic text-brand-navy/90 leading-relaxed font-serif">
                  "{rev.text}"
                </p>
              </div>

              {/* Verified Author tag */}
              <div className="mt-6 pt-4 border-t border-brand-navy/5 flex items-center justify-between text-xs">
                <div>
                  <span className="block font-bold text-brand-navy">{rev.author}</span>
                  {rev.isImplantSpecific && (
                    <span className="text-[9px] uppercase font-bold text-brand-brass tracking-wider block mt-0.5">Highly Recommended</span>
                  )}
                </div>
                <span className="text-[10px] font-mono text-brand-navy/40">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
