import { useId } from 'react';

export function TextInput({ label, hideLabel = true, className = '', ...props }) {
  const id = useId();
  return (
    <>
      {label && (
        <label htmlFor={id} className={hideLabel ? 'skip-link' : 'eyebrow'}>
          {label}
        </label>
      )}
      <input id={id} className={`input ${className}`} {...props} />
    </>
  );
}

export function TextArea({ label, hideLabel = true, className = '', ...props }) {
  const id = useId();
  return (
    <>
      {label && (
        <label htmlFor={id} className={hideLabel ? 'skip-link' : 'eyebrow'}>
          {label}
        </label>
      )}
      <textarea id={id} className={`textarea ${className}`} {...props} />
    </>
  );
}
