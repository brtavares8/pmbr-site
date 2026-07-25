import React from 'react';
import type { FieldError } from 'react-hook-form';
import { cn } from '../../lib/utils';

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: FieldError;
  id: string;
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  ({ label, error, id, className, ...props }, ref) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold text-primary text-sm">
        {label}
      </label>
      <input
        ref={ref}
        id={id}
        className={cn(
          'px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all',
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-accent',
          className
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-red-500 text-sm">
          {error.message}
        </p>
      )}
    </div>
  )
);

FormField.displayName = 'FormField';

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: FieldError;
  id: string;
  options: Array<{ value: string; label: string }>;
}

export const FormSelect = React.forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, error, id, options, className, ...props }, ref) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold text-primary text-sm">
        {label}
      </label>
      <select
        ref={ref}
        id={id}
        className={cn(
          'px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all',
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-accent',
          className
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      >
        <option value="">Selecione...</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-error`} className="text-red-500 text-sm">
          {error.message}
        </p>
      )}
    </div>
  )
);

FormSelect.displayName = 'FormSelect';

interface FormTextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: FieldError;
  id: string;
}

export const FormTextArea = React.forwardRef<HTMLTextAreaElement, FormTextAreaProps>(
  ({ label, error, id, className, ...props }, ref) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold text-primary text-sm">
        {label}
      </label>
      <textarea
        ref={ref}
        id={id}
        className={cn(
          'px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none',
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-accent',
          className
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${id}-error`} className="text-red-500 text-sm">
          {error.message}
        </p>
      )}
    </div>
  )
);

FormTextArea.displayName = 'FormTextArea';
