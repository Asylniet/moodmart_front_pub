import React from 'react';

const CardIcon = ({ width = 32, height = 32, fill = 'none', stroke = '#0B0B0B', ...props }) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 32"
      fill={fill}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M9.99967 18.6666C10.3679 18.6666 10.6663 18.3681 10.6663 17.9999C10.6663 17.6317 10.3679 17.3333 9.99967 17.3333C9.63149 17.3333 9.33301 17.6317 9.33301 17.9999C9.33301 18.3681 9.63149 18.6666 9.99967 18.6666Z"
        fill="#0B0B0B"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.33301 12.5714V8H26.6663V12.5714M5.33301 12.5714H26.6663M5.33301 12.5714V23.3143V24H26.6663V12.5714"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default CardIcon;
