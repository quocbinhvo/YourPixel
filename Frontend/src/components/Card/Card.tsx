import type { CardProps } from './Card.types';
import './Card.css';

export const Card = ({ children, className = '', ...props }: CardProps) => {
  return (
    <div className={`card ${className}`.trim()} {...props}>
      {children}
    </div>
  );
};

