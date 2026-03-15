import { HTMLAttributes } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: 'sm' | 'md' | 'lg';
  shadow?: boolean;
}

export function Card({ padding = 'md', shadow = true, className = '', children, ...props }: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  const shadowClass = shadow ? 'shadow-md hover:shadow-lg transition-shadow duration-200' : '';

  return (
    <div
      className={`bg-white rounded-xl ${paddingClasses[padding]} ${shadowClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
