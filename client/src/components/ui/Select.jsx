import { forwardRef } from 'react';

const Select = forwardRef(function Select(
  { label, error, id, children, className = '', ...props },
  ref
) {
  const selectId = id || props.name;
  const errorId = error ? `${selectId}-error` : undefined;
  return (
    <label className="block text-sm" htmlFor={selectId}>
      {label && <span className="mb-1 block font-medium">{label}</span>}
      <select
        ref={ref}
        id={selectId}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={errorId}
        className={`h-11 w-full rounded-control border bg-surface px-3 text-text ${error ? 'border-danger' : 'border-border'} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error && (
        <span id={errorId} className="mt-1 block text-xs text-danger">
          {error}
        </span>
      )}
    </label>
  );
});

export default Select;
