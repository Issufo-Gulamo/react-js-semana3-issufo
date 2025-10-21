import React from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../contexts/ThemeContext'

const Navbar = () => {
  const { isDark, toggle } = useTheme()
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="font-bold">Meu App</div>
        <div className="flex items-center space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <button onClick={toggle} className="px-2 py-1 rounded bg-white/20">
            {isDark ? 'Light' : 'Dark'}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
