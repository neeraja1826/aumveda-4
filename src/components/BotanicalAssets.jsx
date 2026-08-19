import React from 'react';

/**
 * Botanical Leaf Branch Line Art (Left Hero Border)
 */
export const LeafBranchLeft = ({ className = "botanical-leaf-left" }) => (
  <svg
    className={className}
    viewBox="0 0 120 280"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Main Stem */}
    <path
      d="M15 270 C30 200, 35 120, 25 15"
      stroke="#7A8B77"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.45"
    />
    
    {/* Leaf pairs */}
    <g stroke="#7A8B77" strokeWidth="1.1" strokeOpacity="0.5" fill="#8B9E87" fillOpacity="0.06">
      {/* Pair 1 - top */}
      <path d="M25 15 C15 5, 2 8, 5 22 C12 24, 20 20, 25 15 Z" />
      <path d="M26 30 C38 22, 50 28, 48 40 C38 42, 30 36, 26 30 Z" />
      
      {/* Pair 2 */}
      <path d="M28 65 C12 55, -2 62, 2 78 C15 82, 24 74, 28 65 Z" />
      <path d="M30 85 C46 72, 62 80, 58 98 C44 102, 34 94, 30 85 Z" />
      
      {/* Pair 3 */}
      <path d="M31 125 C14 112, -4 122, 2 140 C16 145, 26 135, 31 125 Z" />
      <path d="M32 150 C50 134, 68 144, 64 164 C48 168, 36 158, 32 150 Z" />
      
      {/* Pair 4 */}
      <path d="M30 190 C12 178, -6 190, 0 208 C15 214, 25 202, 30 190 Z" />
      <path d="M26 215 C44 198, 62 208, 58 228 C42 232, 30 224, 26 215 Z" />
      
      {/* Base sprig */}
      <path d="M22 250 C5 238, -10 252, -2 268 C12 272, 20 260, 22 250 Z" />
    </g>
  </svg>
);

/**
 * Botanical Leaf Branch Line Art (Right Testimonials Border)
 */
export const LeafBranchRight = ({ className = "botanical-leaf-right" }) => (
  <svg
    className={className}
    viewBox="0 0 140 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Main stem curving right to left */}
    <path
      d="M120 290 C80 220, 65 140, 95 10"
      stroke="#7A8B77"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.45"
    />
    
    <g stroke="#7A8B77" strokeWidth="1.1" strokeOpacity="0.5" fill="#8B9E87" fillOpacity="0.07">
      <path d="M95 10 C105 0, 120 4, 118 18 C110 22, 100 16, 95 10 Z" />
      <path d="M90 30 C72 20, 58 26, 60 40 C72 44, 82 38, 90 30 Z" />
      <path d="M85 70 C104 56, 122 64, 118 82 C102 86, 90 78, 85 70 Z" />
      <path d="M80 95 C60 82, 42 92, 48 110 C64 114, 76 104, 80 95 Z" />
      <path d="M75 140 C96 122, 116 132, 110 152 C92 156, 80 148, 75 140 Z" />
      <path d="M72 170 C50 154, 32 166, 38 186 C56 190, 68 180, 72 170 Z" />
      <path d="M76 215 C98 196, 118 208, 112 230 C94 234, 82 224, 76 215 Z" />
      <path d="M84 250 C62 232, 44 246, 52 268 C70 272, 80 260, 84 250 Z" />
    </g>
  </svg>
);

/**
 * Botanical Leaf Branch (CTA Bottom Right Shape)
 */
export const LeafBranchWhite = ({ className = "botanical-leaf-white" }) => (
  <svg
    className={className}
    viewBox="0 0 110 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M55 210 C45 150, 55 80, 50 10"
      stroke="#FFFFFF"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeOpacity="0.85"
    />
    <g stroke="#FFFFFF" strokeWidth="1.2" strokeOpacity="0.85" fill="#FFFFFF" fillOpacity="0.12">
      <path d="M50 10 C40 2, 28 6, 32 18 C40 20, 48 16, 50 10 Z" />
      <path d="M50 25 C62 16, 75 22, 72 34 C62 36, 54 30, 50 25 Z" />
      <path d="M48 55 C32 44, 18 52, 22 66 C36 68, 44 60, 48 55 Z" />
      <path d="M52 75 C68 62, 84 70, 80 85 C66 88, 56 82, 52 75 Z" />
      <path d="M48 110 C30 96, 14 106, 20 122 C36 125, 45 116, 48 110 Z" />
      <path d="M52 135 C70 120, 88 130, 82 148 C66 150, 56 142, 52 135 Z" />
      <path d="M49 170 C30 154, 12 166, 18 184 C36 188, 46 178, 49 170 Z" />
    </g>
  </svg>
);

/**
 * Botanical Leaf Branch (Work Process Left Accent)
 */
export const LeafBranchProcess = ({ className = "process-botanical-left" }) => (
  <svg
    className={className}
    viewBox="0 0 130 290"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M10 280 C28 200, 32 110, 20 10"
      stroke="#FFFFFF"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.4"
    />
    <g stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.45" fill="#FFFFFF" fillOpacity="0.08">
      <path d="M20 10 C10 2, -2 6, 2 20 C10 22, 16 18, 20 10 Z" />
      <path d="M22 25 C34 18, 46 24, 44 36 C34 38, 26 32, 22 25 Z" />
      <path d="M24 60 C8 50, -4 58, 0 72 C12 76, 20 68, 24 60 Z" />
      <path d="M26 80 C42 68, 56 76, 52 92 C38 96, 30 88, 26 80 Z" />
      <path d="M28 120 C10 108, -6 118, 0 134 C14 138, 22 130, 28 120 Z" />
      <path d="M28 145 C46 130, 62 140, 58 158 C42 162, 32 152, 28 145 Z" />
      <path d="M26 185 C8 172, -8 184, -2 202 C12 208, 22 196, 26 185 Z" />
      <path d="M24 210 C40 195, 56 205, 52 224 C38 228, 28 220, 24 210 Z" />
    </g>
  </svg>
);

/**
 * Brand Leaf Sprig Icon (Used in Logo)
 */
export const LogoLeaf = ({ className = "logo-leaf-icon", size = 20 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M3 21C6 14 11 8 21 3C21 13 15 18 8 21C6 21 4 21 3 21Z"
      stroke="#576654"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="#576654"
      fillOpacity="0.15"
    />
    <path
      d="M3 21C9 16 14 11 21 3"
      stroke="#576654"
      strokeWidth="1.3"
      strokeLinecap="round"
    />
    <path
      d="M10 14C12 12 15 11 17 11"
      stroke="#576654"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    <path
      d="M7 17C8 15 11 15 13 15"
      stroke="#576654"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Dotted Grid Matrix (About photo accent)
 */
export const DotGrid = ({ rows = 6, cols = 4, className = "dot-grid-accent" }) => {
  const dots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={c * 12 + 6}
          cy={r * 12 + 6}
          r="1.7"
          fill="#8A9D87"
          opacity="0.5"
        />
      );
    }
  }
  return (
    <svg
      width={cols * 12}
      height={rows * 12}
      viewBox={`0 0 ${cols * 12} ${rows * 12}`}
      className={className}
      aria-hidden="true"
    >
      {dots}
    </svg>
  );
};
