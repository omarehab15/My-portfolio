import * as React from 'react'

export const Button = React.forwardRef(function Button(
  { className = '', variant = 'default', ...props },
  ref
) {
  const base =
    'inline-flex items-center justify-center rounded-2xl px-4 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring disabled:opacity-50 disabled:pointer-events-none shadow-sm'
  const variants = {
    default: 'bg-blue-500 text-white hover:bg-blue-600',
    secondary: 'bg-white text-blue-600 hover:bg-blue-100',
    ghost: 'bg-transparent text-blue-400 hover:text-blue-200'
  }
  const classes = `${base} ${variants[variant] || variants.default} ${className}`
  return <button ref={ref} className={classes} {...props} />
})
