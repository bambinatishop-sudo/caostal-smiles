/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Phone, MapPin, Clock, ExternalLink, CalendarDays } from "lucide-react";
import { LocationInfo } from "../types";

export const Locations: React.FC = () => {
  const offices: LocationInfo[] = [
    {
      name: "Monkey Junction Office",
      address: "6419 Carolina Beach Rd, Ste E, Wilmington, NC 28412",
      phone: "(910) 796-8305",
      phoneRaw: "9107968305",
      hours: [
        { days: "Mon - Thu", time: "8:00 AM - 5:00 PM" },
        { days: "Friday", time: "8:00 AM - 2:00 PM" },
        { days: "Sat - Sun", time: "Closed (Emergency On-Call)" },
      ],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.932454558504!2d-77.89679192426177!3d34.122176472445105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89a9f44ef4a67445%3A0xe54fb70ceece8a24!2s6419%20Carolina%20Beach%20Rd%20e%2C%20Wilmington%2C%20NC%2028412!5e0!3m2!1sen!2sus!4v1718919634567!5m2!1sen!2sus",
      mapDirectionsUrl: "https://maps.google.com/?q=6419+Carolina+Beach+Rd+Ste+E,+Wilmington,+NC+28412",
      isNew: false,
    },
    {
      name: "College Road Office",
      address: "311 S. College Rd, Ste 120, Wilmington, NC 28403",
      phone: "(910) 859-7017",
      phoneRaw: "9108597017",
      hours: [
        { days: "Mon - Thu", time: "8:00 AM - 5:00 PM" },
        { days: "Friday", time: "8:00 AM - 2:00 PM" },
        { days: "Sat - Sun", time: "Closed (Emergency On-Call)" },
      ],
      mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3281.8214227092892!2d-77.88874672425712!3d34.221575272594614!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89a9f5c249a0391d%3A0x6739943dcba6858a!2s311%20S%20College%20Rd%20%23120%2C%20Wilmington%2C%20NC%2028403!5e0!3m2!1sen!2sus!4v1718919712567!5m2!1sen!2sus",
      mapDirectionsUrl: "https://maps.google.com/?q=311+S+College+Rd+Ste+120,+Wilmington,+NC+28403",
      isNew: true, // Marked freshly opened as required!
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
    <section id="locations" className="py-20 bg-brand-cream border-b border-brand-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="eyebrow text-brand-teal mb-3">Community Access</p>
          <h2 className="text-serif font-medium text-3xl sm:text-4xl text-brand-navy tracking-tight">
            Two Modern Dental Clinics in Wilmington, NC
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-brand-navy/70 leading-relaxed">
            With both practices fully operational, active, and equipped with our premium on-site digital tools, our teams are accepting new patient bookings and emergencies matching your scheduling coordinates.
          </p>
        </div>

        {/* Locations Grid Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {offices.map((office, idx) => (
            <div
              key={idx}
              className="bg-white border border-brand-navy/10 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between"
            >
              
              {/* Card Contents */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Header Tag with isNew support - customized with elegant brass left border */}
                <div className="flex items-start justify-between gap-4 border-l-2 border-brand-brass pl-4">
                  <div>
                    <h3 className="text-serif font-semibold text-xl sm:text-2xl text-brand-navy leading-none">
                      {office.name}
                    </h3>
                    <span className="inline-block text-[10px] uppercase font-bold tracking-widest text-brand-teal mt-1">Accepting New Patient Bookings</span>
                  </div>
                  {office.isNew && (
                    <span className="bg-brand-brass text-brand-bone text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm">
                      Newly Opened Office
                    </span>
                  )}
                </div>

                {/* NAP Metadata Details */}
                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start space-x-3 text-xs sm:text-[13px]">
                    <MapPin className="h-5 w-5 text-brand-teal shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-brand-navy">Office Address</span>
                      <span className="text-brand-navy/80 mt-0.5 block">{office.address}</span>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-3 text-xs sm:text-[13px]">
                    <Phone className="h-5 w-5 text-brand-teal shrink-0 mt-0.5" />
                    <div>
                      <span className="block font-bold text-brand-navy">Request Booking & Emergency Lines</span>
                      <a
                        href={`tel:${office.phoneRaw}`}
                        className="text-brand-brass hover:text-brand-teal font-extrabold text-sm sm:text-base mt-0.5 block transition-colors duration-200"
                        title={`Call ${office.name}`}
                      >
                        {office.phone}
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start space-x-3 text-xs sm:text-[13px]">
                    <Clock className="h-5 w-5 text-brand-teal shrink-0 mt-0.5" />
                    <div className="w-full">
                      <span className="block font-bold text-brand-navy">Clinic Business Hours</span>
                      <div className="mt-1.5 space-y-1 block border-t border-brand-navy/5 pt-1.5">
                        {office.hours.map((hr, hidx) => (
                          <div key={hidx} className="flex justify-between text-xs text-brand-navy/85">
                            <span className="font-semibold">{hr.days}</span>
                            <span className="font-mono">{hr.time}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Embedded Maps Box */}
              <div className="h-[220px] sm:h-[280px] w-full bg-brand-bone border-t border-brand-navy/10 relative overflow-hidden">
                <iframe
                  title={`Google Maps embed for Coastal Smiles ${office.name}`}
                  src={office.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full grayscale opacity-[0.9] hover:grayscale-0 transition-all duration-300"
                />
              </div>

              {/* Bottom directions CTA */}
              <div className="p-4 sm:px-8 sm:py-5 bg-brand-bone/35 border-t border-brand-navy/5 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <a
                  href={office.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 bg-white hover:bg-brand-navy hover:text-brand-bone text-brand-navy text-[11.5px] font-bold tracking-wider uppercase border border-brand-navy/15 rounded transition-all duration-200"
                >
                  <MapPin className="mr-1.5 h-3.5 w-3.5 text-brand-brass" />
                  Get Active Directions
                  <ExternalLink className="ml-1 h-3 w-3" />
                </a>

                <a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 bg-brand-teal hover:bg-brand-teal-hover text-brand-bone text-[11.5px] font-semibold uppercase tracking-wider rounded transition-colors duration-200"
                >
                  <CalendarDays className="mr-1.5 h-3.5 w-3.5" />
                  Book This Location
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
