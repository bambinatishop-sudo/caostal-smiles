/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Star, Sliders, ChevronLeft, ChevronRight } from "lucide-react";

export const BeforeAfterSlider: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // We can load two highly contextual Picsum images or elegant vector grids.
  // The before image can be styled, while the after image will show a radiant white smile.
  const beforeImg = "https://picsum.photos/seed/dentalsmilebefore/1000/600?grayscale";
  const afterImg = "https://picsum.photos/seed/dentalsmileafter/1000/600";

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  return (
    <section id="gallery" className="py-20 bg-brand-bone/35 border-b border-brand-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="eyebrow text-brand-teal mb-2">Transformative Results</p>
          <h2 className="text-serif text-3xl sm:text-4xl font-medium text-brand-navy tracking-tight">
            Before & After Clinical Restorations
          </h2>
          <p className="text-sm sm:text-base text-brand-navy/75 mt-3">
            Slide the interactive separator to view typical porcelain crowns and dental implant restorations completed by Dr. Colin Le in our Wilmington offices.
          </p>
        </div>

        {/* Central interactive slider container */}
        <div className="max-w-4xl mx-auto">
          
          <div
            ref={containerRef}
            className="relative h-[240px] sm:h-[350px] md:h-[480px] w-full rounded-xl overflow-hidden shadow-xl border border-brand-navy/15 select-none cursor-ew-resize bg-brand-navy"
            onMouseDown={handleMouseDown}
            onTouchStart={handleMouseDown}
          >
            {/* After Image (Full background) */}
            <div className="absolute inset-0">
              <img
                src={afterImg}
                alt="After advanced dental implants restoration - healthy radiant smile in Wilmington"
                className="w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              {/* After label */}
              <div className="absolute bottom-4 right-4 bg-brand-navy/80 backdrop-blur-sm text-brand-bone text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded">
                After Restorative Treatment
              </div>
            </div>

            {/* Before Image (Clipped on top based on sliderPosition) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={beforeImg}
                alt="Before advanced dental implants restoration - compromised tooth structure"
                className="absolute inset-0 w-full h-full object-cover max-w-none pointer-events-none"
                style={{
                  width: containerRef.current ? containerRef.current.getBoundingClientRect().width : "100%",
                  height: containerRef.current ? containerRef.current.getBoundingClientRect().height : "100%",
                }}
                referrerPolicy="no-referrer"
              />
              {/* Before label */}
              <div className="absolute bottom-4 left-4 bg-brand-brass/90 text-brand-bone text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded whitespace-nowrap">
                Before Treatment
              </div>
            </div>

            {/* Sliding line separator */}
            <div
              className="absolute inset-y-0 w-1 bg-brand-brass cursor-ew-resize"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Drag controller knob */}
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-brand-brass hover:bg-brand-brass-hover text-brand-bone rounded-full border border-brand-bone shadow-lg flex items-center justify-between px-1.5 transition-colors duration-200"
              >
                <ChevronLeft className="h-4.5 w-4.5" />
                <ChevronRight className="h-4.5 w-4.5" />
              </div>
            </div>

          </div>

          {/* Slider interactive hint */}
          <div className="flex items-center justify-between mt-4 px-2 text-xs text-brand-navy/60 font-medium">
            <span>← Slide left to view After treatment</span>
            <span className="flex items-center text-brand-teal gap-1">
              <Sliders className="h-3 w-3" /> Drag the gold button to compare
            </span>
            <span>Slide right to view Before treatment →</span>
          </div>

          {/* Supportive Clinical Notes */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-white rounded-lg p-6 border border-brand-navy/5 text-left">
            <div>
              <span className="block font-bold text-sm text-brand-navy mb-1">Naturally Sourced Materials</span>
              <p className="text-xs text-brand-navy/70 leading-relaxed">We use only premium, biocompatible zirconium and lithium disilicate porcelain for lifelong, natural translucency.</p>
            </div>
            <div>
              <span className="block font-bold text-sm text-brand-navy mb-1">Precision 3D Imaging</span>
              <p className="text-xs text-brand-navy/70 leading-relaxed">Dr. Le maps details of your jawbone structural layout in 3D to ensure exact placement without micro-shifting.</p>
            </div>
            <div>
              <span className="block font-bold text-sm text-brand-navy mb-1">Comfort-First Philosophy</span>
              <p className="text-xs text-brand-navy/70 leading-relaxed">Virtually painless procedures. Our customized sedation options enable a calm, comforting clinical environment.</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
