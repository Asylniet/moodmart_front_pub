import React from 'react';
import { IconType } from '../../../core/type/icon.type';

export const CheckIcon: React.FC<IconType> = ({
  size = 24,
  color = '#333333', // Default color to match the SVG provided
  className,
  onClick,
}) => {
  return (
    <svg
      width={size}
      height={size}
      className={className}
      onClick={onClick}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0)">
        <path
          d="M12 20C14.2091 20 16.2091 19.1046 17.6568 17.6568C19.1046 16.2091 20 14.2091 20 12C20 9.79088 19.1046 7.79088 17.6568 6.34314C16.2091 4.89543 14.2091 4 12 4C9.79088 4 7.79088 4.89543 6.34314 6.34314C4.89543 7.79088 4 9.79088 4 12C4 14.2091 4.89543 16.2091 6.34314 17.6568C7.79088 19.1046 9.79088 20 12 20Z"
          fill={color}
        />
        <path
          d="M8.80078 12.4L11.2008 14.8L16.0008 10"
          stroke="white"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export default CheckIcon;
