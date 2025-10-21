import React from 'react'

const Button = ({ children, variant='primary', onClick, className='' }) => {
  const base = 'px-4 py-2 rounded font-medium focus:outline-none transition'
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  }
  return (
    <button onClick={onClick} className={[base, variants[variant] || variants.primary, className].join(' ')}>
      {children}
    </button>
  )
}

export default Button
