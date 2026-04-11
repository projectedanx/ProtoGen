
import React from 'react';

export const RocketIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a6 6 0 01-7.38 5.84m2.56-5.84a6 6 0 016.38-5.84l-2.05-2.05a6 6 0 01-5.84 6.38zM12 6a6 6 0 016 6h4.5a1.5 1.5 0 010 3h-4.5a6 6 0 01-6-6V6z"
    />
  </svg>
);
