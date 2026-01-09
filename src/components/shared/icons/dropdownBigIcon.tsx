import React from 'react';
import { IconType } from '../../../core/type/icon.type';

export const DropdownBigIcon: React.FC<IconType> = ({
  size = 32,
  color = '#131315',
  className,
  onClick,
}) => {
  return (
    <svg
      width={size}
      height={size}
      className={`${className} group hover:cursor-pointer`}
      onClick={onClick}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.29289 20.7071C7.68342 21.0976 8.31658 21.0976 8.70711 20.7071L16 13.4142L23.2929 20.7071C23.6834 21.0976 24.3166 21.0976 24.7071 20.7071C25.0976 20.3166 25.0976 19.6834 24.7071 19.2929L16.7071 11.2929C16.3166 10.9024 15.6834 10.9024 15.2929 11.2929L7.29289 19.2929C6.90237 19.6834 6.90237 20.3166 7.29289 20.7071Z"
        fill={color}
      />
    </svg>
  );
};
