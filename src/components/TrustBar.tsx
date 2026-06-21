/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Star, Shield, Landmark, DollarSign, MapPin } from "lucide-react";

export const TrustBar: React.FC = () => {
  return (
    <div id="reputation-trust-bar" className="bg-brand-navy text-brand-bone py-3.5 px-6 sm:px-12 border-y border-brand-brass/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-y-4 gap-x-8 text-center text-[11px] font-semibold tracking-[0.05em] uppercase text-brand-bone">
          
          <div className="flex items-center space-x-2">
            <span className="h-1.5 w-1.5 bg-brand-brass rounded-full"></span>
            <span>99% Procedures In-House</span>
          </div>

          <div className="hidden lg:block h-3.5 w-[1px] bg-brand-bone/15"></div>

          <div className="flex items-center space-x-2">
            <span className="h-1.5 w-1.5 bg-brand-brass rounded-full"></span>
            <span>ADA & NC Dental Society</span>
          </div>

          <div className="hidden lg:block h-3.5 w-[1px] bg-brand-bone/15"></div>

          <div className="flex items-center space-x-2">
            <span className="h-1.5 w-1.5 bg-brand-brass rounded-full"></span>
            <span>All Major Insurances Accepted</span>
          </div>

          <div className="hidden lg:block h-3.5 w-[1px] bg-brand-bone/15"></div>

          <div className="flex items-center space-x-2">
            <span className="h-1.5 w-1.5 bg-brand-brass rounded-full"></span>
            <span>Same-Day Emergency Care</span>
          </div>

          <div className="hidden lg:block h-3.5 w-[1px] bg-brand-bone/15"></div>

          <div className="flex items-center space-x-2">
            <span className="h-1.5 w-1.5 bg-brand-brass rounded-full"></span>
            <span>In-House Financing Plans</span>
          </div>

        </div>
      </div>
    </div>
  );
};
