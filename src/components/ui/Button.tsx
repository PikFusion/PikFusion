import React from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'outline' | 'light' | 'outline-light';

interface ButtonProps {
  children: React.ReactNode;
  to: string;
  variant?: Variant;
  className?: string;
}

const variants: Record<Variant, string> = {
  primary: '',
  outline: 'btn-outline',
  light: 'btn-light',
  'outline-light': 'btn-outline-light',
};

/** Link styled as a button. In-page targets such as "#contact" stay plain anchors. */
const Button: React.FC<ButtonProps> = ({ children, to, variant = 'primary', className = '' }) => {
  const classes = `btn ${variants[variant]} ${className}`;
  return to.startsWith('#') ? <a href={to} className={classes}>{children}</a> : <Link to={to} className={classes}>{children}</Link>;
};

export default Button;
