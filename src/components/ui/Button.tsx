import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  to: string;
  variant?: 'primary' | 'light';
  className?: string;
}

/** Link styled as a button. In-page targets such as "#contact" stay plain anchors. */
const Button: React.FC<ButtonProps> = ({ children, to, variant = 'primary', className = '' }) => {
  const classes = `btn ${variant === 'light' ? 'btn-light' : ''} ${className}`;
  return to.startsWith('#') ? (
    <a href={to} className={classes}>{children}</a>
  ) : (
    <Link to={to} className={classes}>{children}</Link>
  );
};

export default Button;
