import React from 'react';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'secondary';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: BadgeSize;
  className?: string;
  rounded?: boolean;
  outline?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  rounded = false,
  outline = false,
}) => {
  const getVariantClasses = () => {
    if (outline) {
      switch (variant) {
        case 'success':
          return 'border-green-500 text-green-700 dark:text-green-400 bg-transparent';
        case 'warning':
          return 'border-yellow-500 text-yellow-700 dark:text-yellow-400 bg-transparent';
        case 'error':
          return 'border-red-500 text-red-700 dark:text-red-400 bg-transparent';
        case 'info':
          return 'border-blue-500 text-blue-700 dark:text-blue-400 bg-transparent';
        case 'secondary':
          return 'border-gray-500 text-gray-700 dark:text-gray-400 bg-transparent';
        case 'default':
        default:
          return 'border-gray-300 text-gray-700 dark:text-gray-300 dark:border-gray-600 bg-transparent';
      }
    } else {
      switch (variant) {
        case 'success':
          return 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100';
        case 'warning':
          return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100';
        case 'error':
          return 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100';
        case 'info':
          return 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100';
        case 'secondary':
          return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-100';
        case 'default':
        default:
          return 'bg-gray-50 text-gray-800 dark:bg-gray-800 dark:text-gray-100';
      }
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-2 py-0.5 text-xs';
      case 'md':
        return 'px-2.5 py-1 text-sm';
      case 'lg':
        return 'px-3 py-1.5 text-base';
      default:
        return 'px-2.5 py-1 text-sm';
    }
  };

  const baseClasses = 'inline-flex items-center font-medium';
  const borderClasses = outline ? 'border' : '';
  const roundedClasses = rounded ? 'rounded-full' : 'rounded';
  const variantClasses = getVariantClasses();
  const sizeClasses = getSizeClasses();

  return (
    <span
      className={`${baseClasses} ${borderClasses} ${roundedClasses} ${variantClasses} ${sizeClasses} ${className}`}
    >
      {children}
    </span>
  );
};