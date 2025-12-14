import { forwardRef } from 'react';
import type { InputProps } from './Input.types';
import './Input.css';

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = '', ...props }, ref) => {
        return (
            <div className="input-wrapper">
                {label && (
                    <label htmlFor={props.id} className="input-label">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={`input ${error ? 'input-error' : ''} ${className}`.trim()}
                    {...props}
                />
                {error && <span className="input-error-message">{error}</span>}
            </div>
        );
    }
);

Input.displayName = 'Input';
