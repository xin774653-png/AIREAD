import React from 'react'
import { classNames } from '../../../utils/classNames'
import './Button.css'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger'
  loading?: boolean
  icon?: React.ReactNode
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  loading = false,
  icon,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      className={classNames(
        'base-button',
        `button--${variant}`,
        loading && 'button--loading',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="spinner" aria-hidden="true" />}
      {icon && !loading && <span className="button-icon">{icon}</span>}
      <span className="button-content">{children}</span>
    </button>
  )
}
