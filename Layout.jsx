import React from 'react'
import Navbar from './Navbar'
import Footer from './Footer'
import { ThemeProvider } from '../contexts/ThemeContext'

const Layout = ({ children }) => {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-4xl mx-auto w-full p-4">{children}</main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default Layout
