import React from 'react';
import { cn } from '../../lib/utils';

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export const SectionHeading = React.forwardRef<HTMLDivElement, SectionHeadingProps>(
  ({ title, subtitle, centered = true, className, ...props }, ref) => (
    <div ref={ref} className={cn(centered && 'text-center', className)} {...props}>
      <h2 className="text-4xl md:text-5xl font-bold font-display text-primary mb-4">
        {title}
      </h2>
      {subtitle && <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  )
);

SectionHeading.displayName = 'SectionHeading';
