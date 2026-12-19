import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  { label, error, id, className = '', ...props },
  ref
) {
  const inputId = id || props.name;
  const errorId = error ? `${inputId}-error` : undefined;
  return (
    <label className="block text-sm" htmlFor={inputId}>
      {label && <span className="mb-1 block font-medium">{label}</span>}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={errorId}
        className={`h-11 w-full rounded-control border bg-surface px-3 text-text outline-none ${error ? 'border-danger' : 'border-border'} ${className}`}
        {...props}
      />
      {error && (
        <span id={errorId} className="mt-1 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  );
});

export default Input;
