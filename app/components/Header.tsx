'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

interface HeaderProps {
  activePage?: 'home' | 'skills' | 'about' | 'projects'
}

export default function Header({ activePage }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white hover:text-gray-300 transition-colors">
              Ajay
            </Link>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <Link 
                href="/" 
                className={`hover:text-gray-400 transition-colors font-medium ${
                  activePage === 'home' ? 'text-white' : 'text-gray-300'
                }`}
              >
                Home
              </Link>
              <Link 
                href="/skills" 
                className={`hover:text-gray-400 transition-colors font-medium ${
                  activePage === 'skills' ? 'text-white' : 'text-gray-300'
                }`}
              >
                Skills
              </Link>
              <Link 
                href="/about" 
                className={`hover:text-gray-400 transition-colors font-medium ${
                  activePage === 'about' ? 'text-white' : 'text-gray-300'
                }`}
              >
                About
              </Link>
              <Link 
                href="/projects" 
                className={`hover:text-gray-400 transition-colors font-medium ${
                  activePage === 'projects' ? 'text-white' : 'text-gray-300'
                }`}
              >
                Projects
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="md:hidden text-white hover:text-gray-300 transition-colors p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-transform duration-300 ease-in-out pt-16 ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={closeMenu}
        />

        {/* Menu Content */}
        <div className="absolute right-0 top-0 h-full w-64 bg-black border-l border-gray-800 shadow-xl">
          <div className="flex flex-col p-6 space-y-6">
            <button
              onClick={closeMenu}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>

            <nav className="flex flex-col space-y-4">
              {/* Home Link - First and Prominent */}
              <Link
                href="/"
                onClick={closeMenu}
                className={`text-lg font-bold transition-colors py-3 px-4 rounded-lg hover:bg-gray-800 border ${
                  activePage === 'home' ? 'text-white border-white' : 'text-gray-300 border-gray-600'
                }`}
              >
                Home
              </Link>
              
              {/* Divider */}
              <div className="h-px bg-gray-700"></div>
              
              <Link
                href="/skills"
                onClick={closeMenu}
                className={`text-lg font-medium transition-colors py-2 px-4 rounded-lg hover:bg-gray-800 ${
                  activePage === 'skills' ? 'text-white' : 'text-gray-300'
                }`}
              >
                Skills
              </Link>
              <Link
                href="/about"
                onClick={closeMenu}
                className={`text-lg font-medium transition-colors py-2 px-4 rounded-lg hover:bg-gray-800 ${
                  activePage === 'about' ? 'text-white' : 'text-gray-300'
                }`}
              >
                About
              </Link>
              <Link
                href="/projects"
                onClick={closeMenu}
                className={`text-lg font-medium transition-colors py-2 px-4 rounded-lg hover:bg-gray-800 ${
                  activePage === 'projects' ? 'text-white' : 'text-gray-300'
                }`}
              >
                Projects
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </>
  )
}
