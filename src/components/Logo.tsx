/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface LogoProps {
  variant?: "color" | "light" | "dark";
  className?: string;
  height?: number;
}

export const Logo: React.FC<LogoProps> = ({
  variant = "color",
  className = "",
  height = 42,
}) => {
  // We'll scale width proportionally based on height.
  // Original aspect ratio is about 4.25:1 (approx 212 x 50)
  const width = Math.round(height * 4.25);

  const getColors = () => {
    switch (variant) {
      case "light":
        return {
          sunGradientStart: "#FFFFFF",
          sunGradientEnd: "#FFFFFF",
          seagulls: "rgba(18, 38, 58, 0.4)",
          waves: "#FFFFFF",
          textCoastal: "#FFFFFF",
          textSmiles: "#FFFFFF",
          textFamily: "rgba(255, 255, 255, 0.7)",
        };
      case "dark":
        return {
          sunGradientStart: "#12263A",
          sunGradientEnd: "#12263A",
          seagulls: "#F6F1EA",
          waves: "#12263A",
          textCoastal: "#12263A",
          textSmiles: "#12263A",
          textFamily: "rgba(18, 38, 58, 0.7)",
        };
      case "color":
      default:
        return {
          sunGradientStart: "#FFD03A",
          sunGradientEnd: "#FFA500",
          seagulls: "#FFFFFF",
          waves: "#4BA0C9",
          textCoastal: "#12263A",
          textSmiles: "#2C6E7F", // Muted brand teal
          textFamily: "#718096", // slate/gray
        };
    }
  };

  const colors = getColors();

  return (
    <div className={`flex items-center select-none ${className}`} style={{ height }}>
      <svg
        id="coastal-smiles-vector-logo"
        viewBox="0 0 212 50"
        height="100%"
        width={width}
        className="overflow-visible"
        aria-label="Coastal Smiles Family Dentistry Logo"
      >
        <defs>
          {variant === "color" && (
            <>
              {/* Sun Gradient */}
              <linearGradient id="logoSunGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.sunGradientStart} />
                <stop offset="100%" stopColor={colors.sunGradientEnd} />
              </linearGradient>
              {/* Waves Gradient */}
              <linearGradient id="logoWavesGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4BA0C9" />
                <stop offset="50%" stopColor="#2C6E7F" />
                <stop offset="100%" stopColor="#12263A" />
              </linearGradient>
            </>
          )}
        </defs>

        {/* LOGO SYMBOL: Sun & Waves (Left) */}
        <g transform="translate(2, 2)">
          {/* Sun circle */}
          <circle
            cx="22"
            cy="22"
            r="19"
            fill={variant === "color" ? "url(#logoSunGrad)" : colors.sunGradientStart}
          />

          {/* Seagulls in Sun */}
          <path
            d="M10 13 C11 11, 13 11, 14 13 M14 13 C15 11, 17 11, 18 13"
            stroke={colors.seagulls}
            strokeWidth="0.8"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M21 16 C22 14.5, 23.5 14.5, 24.5 16 M24.5 16 C25.5 14.5, 27 14.5, 28 16"
            stroke={colors.seagulls}
            strokeWidth="0.8"
            strokeLinecap="round"
            fill="none"
          />

          {/* Ocean Waves */}
          <path
            d="M 1 29 Q 12 25, 23 29 T 45 29"
            fill="none"
            stroke={variant === "color" ? "url(#logoWavesGrad)" : colors.waves}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M -1 34 Q 11 31, 23 34 T 45 34"
            fill="none"
            stroke={variant === "color" ? "url(#logoWavesGrad)" : colors.waves}
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 3 39 Q 13 37, 23 39 T 43 39"
            fill="none"
            stroke={variant === "color" ? "url(#logoWavesGrad)" : colors.waves}
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>

        {/* LOGO TEXT (Right) */}
        <g transform="translate(56, 8)">
          {/* COASTAL SMILES */}
          <text
            x="0"
            y="18"
            fontFamily="'Inter', sans-serif"
            fontSize="19"
            fontWeight="300"
            letterSpacing="-0.2px"
            fill={colors.textCoastal}
          >
            COASTAL
            <tspan fontWeight="500" fill={colors.textSmiles}>
              SMILES
            </tspan>
          </text>

          {/* FAMILY DENTISTRY */}
          <text
            x="0"
            y="32"
            fontFamily="'Inter', sans-serif"
            fontSize="9"
            fontWeight="400"
            letterSpacing="3.5px"
            fill={colors.textFamily}
            opacity="0.9"
          >
            FAMILY DENTISTRY
          </text>
        </g>
      </svg>
    </div>
  );
};
