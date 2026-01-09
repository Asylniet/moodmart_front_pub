import React, { forwardRef } from 'react';
import { ArrowIcon } from './icons/arrowIcon';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import Loader from '@/components/widgets/Loader';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: VariantProps<typeof variants>['variant'];
  size?: VariantProps<typeof variants>['size'];
  arrow?: boolean;
  isLoading?: boolean;
  disabled?: boolean;
}

const variants = cva(
  'relative font-500 duration-300 ease-in-out flex items-center gap-2 text-16px disabled:cursor-not-allowed disabled:pointer-events-none',
  {
    variants: {
      size: {
        default: 'py-3 px-6',
        icon: 'p-2 aspect-square',
        small: 'py-2 px-4',
      },
      variant: {
        unstyled: '',
        primary: `bg-black border border-transparent text-white hover:text-white hover:bg-primary disabled:bg-gray-400 disabled:border-gray-400 disabled:text-gray-200`,
        ghost: 'bg-transparent hover:bg-gray-100 disabled:text-gray-400',
        transparent: 'group text-grey hover:text-primary disabled:text-gray-400',
        outline: 'border border-black hover:text-white hover:bg-black disabled:border-gray-400 disabled:text-gray-400',
        link: 'text-primary hover:text-black underline p-0 disabled:text-gray-400',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
);

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { children, variant, arrow, className, onClick, isLoading, size, disabled, ...props },
    ref,
  ) => {
    const iconColor = variant === 'primary' ? 'white' : 'black';
    const classes = cn(variants({ size, variant }), className, {
      'cursor-not-allowed pointer-events-none brightness-75': isLoading || disabled,
    });

    return (
      <button
        ref={ref}
        onClick={onClick}
        className={classes}
        type="button"
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && <Loader />}
        {children}
        {arrow && (
          <ArrowIcon
            color={iconColor}
            className={`${variant === 'transparent' ? 'group-hover:fill-primary duration-200 ease-in-out' : ''}`}
          />
        )}
      </button>
    );
  },
);

Button.displayName = 'Button';
export default Button;
