import React, { InputHTMLAttributes, forwardRef } from 'react';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, error, helperText, className = '', ...props }, ref) => {
    return (
      <div className="flex items-start mb-4">
        <div className="flex items-center h-5">
          <input
            ref={ref}
            type="checkbox"
            className={`
              h-4 w-4 rounded 
              border-gray-300 dark:border-gray-600
              text-indigo-600 
              focus:ring-indigo-500 
              ${error ? 'border-red-500 focus:ring-red-500' : ''}
              ${className}
            `}
            {...props}
          />
        </div>
        <div className="ml-3 text-sm">
          {label && (
            <label className="font-medium text-gray-700 dark:text-gray-300">
              {label}
            </label>
          )}
          {error && <p className="mt-1 text-sm text-red-600 dark:text-red-500">{error}</p>}
          {helperText && !error && (
            <p className="text-gray-500 dark:text-gray-400">{helperText}</p>
          )}
        </div>
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';