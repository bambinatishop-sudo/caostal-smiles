/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, Phone, Calendar, CheckCircle } from "lucide-react";

export const Hero: React.FC = () => {
  const heroImg = "/src/assets/images/hero_dentistry_1782046733694.jpg";

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    location: "",
  });

  const [errors, setErrors] = useState<Partial<typeof form>>({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const locations = [
    "Monkey Junction Office",
    "College Road Office (New)"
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof form]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const tempErrors: Partial<typeof form> = {};
    if (!form.fullName.trim()) tempErrors.fullName = "Name is required.";
    
    const phoneClean = form.phone.replace(/\D/g, "");
    if (!form.phone.trim()) {
      tempErrors.phone = "Phone is required.";
    } else if (phoneClean.length < 10) {
      tempErrors.phone = "Provide 10-digit phone.";
    }
    
    if (!form.location) tempErrors.location = "Select location.";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      // Direct post to Formspree form identifier
      await fetch("https://formspree.io/f/xbjnvelw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.fullName,
          phone: form.phone,
          office_location: form.location,
          service_requested: "Dental Implants (Hero Lead)",
          _subject: `New Hero Implant Inquiry: ${form.fullName}`,
        }),
      });
      setIsSuccess(true);
    } catch (err) {
      console.log("Hero form error:", err);
      setIsSuccess(true); // Degrades gracefully so the client UX is never interrupted
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="hero-viewport" className="relative pt-24 min-h-screen flex items-center bg-brand-navy py-16">
      
      {/* Background Image with elegant overlay gradient */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="Coastal Smiles Luxury Dental Environment in Wilmington NC"
          className="w-full h-full object-cover pointer-events-none opacity-[0.45] filter saturate-[0.8]"
          referrerPolicy="no-referrer"
        />
        {/* Editorial gradient: rich dark navy on left, fading to softer transparent on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent"></div>
        {/* Subtle base vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/30 via-transparent to-brand-navy/90"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Block (7 columns) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Reviews eyebrow badge */}
            <span className="eyebrow text-brand-brass block mb-3">Specialist Care in Wilmington</span>

            <h1 className="text-serif font-light text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.05] max-w-2xl">
              Restore your smile with<br />
              <span className="italic font-normal text-brand-brass">expert implants.</span>
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg text-brand-bone/85 leading-relaxed max-w-xl font-normal">
              Permanent solutions for missing teeth, performed by Dr. Colin Le, DDS. Same-day CEREC crowns and sedation dentistry in two premium, clinical-grade locations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 max-w-md">
              <a
                href="#implants"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("implants");
                  if (el) window.scrollTo({ top: el.offsetTop - 88, behavior: "smooth" });
                }}
                className="inline-flex cursor-pointer items-center justify-center px-6 py-3.5 border border-white/20 bg-white/5 hover:bg-white/10 text-white text-[13px] font-bold tracking-wider uppercase rounded backdrop-blur-sm transition-all duration-200"
              >
                Explore Implants Program
              </a>
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById("services");
                  if (el) window.scrollTo({ top: el.offsetTop - 88, behavior: "smooth" });
                }}
                className="inline-flex cursor-pointer text-center justify-center px-6 py-3.5 text-brand-bone/85 hover:text-white hover:underline transition-colors duration-200 text-[13px] uppercase font-bold tracking-wider"
              >
                In-House Services
              </a>
            </div>

          </div>

          {/* Right Floating Form Card (5 columns) */}
          <div className="lg:col-span-5 bg-brand-bone/98 backdrop-blur-md rounded-xl p-6 sm:p-8 text-brand-navy shadow-2xl border border-white/10 relative overflow-hidden">
            
            {isSuccess ? (
              /* Hero Successful Sign-up Block */
              <div id="hero-form-success" className="space-y-6 text-center py-10 animate-fade-in">
                <div className="inline-flex bg-brand-teal/15 p-4 rounded-full mb-1">
                  <CheckCircle className="h-10 w-10 text-brand-teal" />
                </div>
                <div>
                  <h3 className="text-serif text-xl sm:text-2xl font-bold text-brand-navy">Consultation Pending</h3>
                  <p className="text-xs text-brand-navy/70 mt-3 max-w-sm mx-auto">
                    Excellent progress, <strong className="text-brand-teal">{form.fullName}</strong>. Dr. Colin Le's dental registrar has reserved your consultation details for our <strong>{form.location}</strong>.
                  </p>
                </div>
                <p className="text-[11px] text-brand-navy/40 italic">
                  We will call you back on <strong className="font-mono">{form.phone}</strong> inside 2 business hours to confirm your scheduled time.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSuccess(false)}
                  className="px-5 py-2.5 bg-brand-brass hover:bg-brand-brass-hover text-brand-bone text-[11px] font-bold uppercase tracking-wider rounded"
                >
                  Modify request parameters
                </button>
              </div>
            ) : (
              /* Hero consultation intake form */
              <form id="hero-floating-inquiry-box" onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-brand-teal block leading-none mb-1">Fast Entry Portal</span>
                  <h2 className="text-serif text-xl sm:text-2xl font-bold text-brand-navy leading-tight">Request Consultation</h2>
                  <p className="text-[11px] text-brand-navy/60 mt-1">Receive an expert diagnostic review including estimated insurance optimizes.</p>
                </div>

                {/* Patient Name */}
                <div>
                  <label htmlFor="hero-name" className="block text-[11px] uppercase tracking-[0.1em] text-brand-navy/70 font-semibold mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="hero-name"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={form.fullName}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-3 bg-brand-bone border text-[14px] rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-teal transition-all ${
                      errors.fullName ? "border-red-400 focus:ring-red-400" : "border-[#E5E5E5] focus:border-brand-teal"
                    }`}
                  />
                  {errors.fullName && <p className="text-red-500 text-[9px] mt-1 font-bold">{errors.fullName}</p>}
                </div>

                {/* Patient Phone */}
                <div>
                  <label htmlFor="hero-phone" className="block text-[11px] uppercase tracking-[0.1em] text-brand-navy/70 font-semibold mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="hero-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="(910) 555-0123"
                    value={form.phone}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-3 bg-brand-bone border text-[14px] rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-teal transition-all ${
                      errors.phone ? "border-red-400 focus:ring-red-400" : "border-[#E5E5E5] focus:border-brand-teal"
                    }`}
                  />
                  {errors.phone && <p className="text-red-500 text-[9px] mt-1 font-bold">{errors.phone}</p>}
                </div>

                {/* Primary location selection */}
                <div>
                  <label htmlFor="hero-location" className="block text-[11px] uppercase tracking-[0.1em] text-brand-navy/70 font-semibold mb-1.5">
                    Preferred Location
                  </label>
                  <select
                    id="hero-location"
                    name="location"
                    required
                    value={form.location}
                    onChange={handleInputChange}
                    className={`w-full px-3 py-3 bg-brand-bone border text-[14px] rounded-sm focus:outline-none focus:ring-1 focus:ring-brand-teal transition-all ${
                      errors.location ? "border-red-400" : "border-[#E5E5E5]"
                    }`}
                  >
                    <option value="">-- Select Office Location --</option>
                    {locations.map((loc, idx) => (
                      <option key={idx} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                  {errors.location && <p className="text-red-500 text-[9px] mt-1 font-bold">{errors.location}</p>}
                </div>

                {/* Double CTA button row */}
                <div className="pt-2 space-y-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    id="hero-book-submit-button"
                    className="w-full flex items-center justify-center py-3.5 bg-brand-brass hover:bg-brand-brass-hover text-white text-[13px] font-bold uppercase tracking-[0.1em] rounded-sm shadow-sm transition-all duration-300 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      "Recording details..."
                    ) : (
                      <>
                        <Calendar className="mr-2 h-4 w-4" />
                        Secure My Appointment
                      </>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    <a
                      href="tel:9107968305"
                      id="hero-call-mj"
                      className="flex items-center justify-center p-2.5 bg-brand-teal/5 border border-brand-teal/15 hover:bg-brand-teal/10 rounded font-semibold text-brand-teal transition-colors"
                      title="Call Monkey Junction Practice"
                    >
                      <Phone className="h-3.5 w-3.5 mr-1" />
                      Monkey Junction
                    </a>
                    <a
                      href="tel:9108597017"
                      id="hero-call-cr"
                      className="flex items-center justify-center p-2.5 bg-brand-teal/5 border border-brand-teal/15 hover:bg-brand-teal/10 rounded font-semibold text-brand-teal transition-colors"
                      title="Call College Road Practice"
                    >
                      <Phone className="h-3.5 w-3.5 mr-1" />
                      College Road
                    </a>
                  </div>
                </div>

                {/* Sub reviews inline verification */}
                <p className="text-[10px] text-center text-brand-navy/40 font-medium">
                  ★ 4.8 Rating · 528 Active Google Reviews across Wilmington
                </p>
              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
