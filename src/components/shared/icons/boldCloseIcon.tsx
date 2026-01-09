import React from 'react';
import { IconType } from '../../../core/type/icon.type';

export const BoldCloseIcon: React.FC<IconType> = ({
  size = 25,
  color = 'white',
  className,
  onClick,
}) => {
  return (
    <svg
      width={size}
      height={size}
      className={`${className} cursor-pointer group hover:cursor-pointer`}
      onClick={onClick}
      viewBox="0 0 25 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        className="group-hover:stroke-primary transition duration-300 ease-in-out"
        d="M20.9004 4L4.90039 19.9999"
        stroke={color}
        strokeWidth="2.6"
      />
      <path
        className="group-hover:stroke-primary transition duration-300 ease-in-out"
        d="M20.9004 20L4.90039 4.00009"
        stroke={color}
        strokeWidth="2.6"
      />
    </svg>
  );
};
