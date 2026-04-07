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
    console.log('Menu toggled, current state:', isMenuOpen)
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    console.log('Menu closed')
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800 h-14 sm:h-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-full flex items-center justify-between">
          
          {/* Logo */}
          <Link
            href="/"
            className="text-xl sm:text-2xl font-bold text-white hover:text-gray-300 transition-colors"
          >
            Ajay
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            <Link
              href="/"
              className={`hover:text-gray-400 transition-colors font-medium text-sm sm:text-base ${
                activePage === 'home'
                  ? 'text-white'
                  : 'text-gray-300'
              }`}
            >
              Home
            </Link>

            <Link
              href="/skills"
              className={`hover:text-gray-400 transition-colors font-medium text-sm sm:text-base ${
                activePage === 'skills'
                  ? 'text-white'
                  : 'text-gray-300'
              }`}
            >
              Skills
            </Link>

            <Link
              href="/about"
              className={`hover:text-gray-400 transition-colors font-medium text-sm sm:text-base ${
                activePage === 'about'
                  ? 'text-white'
                  : 'text-gray-300'
              }`}
            >
              About
            </Link>

            <Link
              href="/projects"
              className={`hover:text-gray-400 transition-colors font-medium text-sm sm:text-base ${
                activePage === 'projects'
                  ? 'text-white'
                  : 'text-gray-300'
              }`}
            >
              Projects
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              toggleMenu()
            }}
            className="md:hidden text-white hover:text-gray-300 transition-colors p-2 -mr-2 relative z-50"
            aria-label="Toggle menu"
            type="button"
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            ) : (
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed inset-0 z-40 transition-opacity duration-300 ease-in-out ${
          isMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 top-14 sm:top-16 bg-black/50 backdrop-blur-sm"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            closeMenu()
          }}
        />

        {/* Menu Content */}
        <div
          className={`absolute right-0 top-14 sm:top-16 h-[calc(100%-3.5rem)] sm:h-[calc(100%-4rem)] w-72 sm:w-80 bg-black border-l border-gray-800 shadow-xl transition-transform duration-300 ease-in-out ${
            isMenuOpen
              ? 'translate-x-0'
              : 'translate-x-full'
          }`}
        >

          <div className="flex flex-col p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto h-full">

            {/* Close Button */}
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                closeMenu()
              }}
              className="absolute top-3 sm:top-4 right-3 sm:right-4 text-gray-400 hover:text-white transition-colors p-1 z-10"
              aria-label="Close menu"
              type="button"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Navigation */}
            <nav className="flex flex-col space-y-3 sm:space-y-4 mt-8 sm:mt-10">

              {/* Home */}
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  window.location.href = '/'
                }}
                className={`text-base sm:text-lg font-bold transition-colors py-3 sm:py-4 px-4 sm:px-6 rounded-lg hover:bg-gray-800 border ${
                  activePage === 'home'
                    ? 'text-white border-white'
                    : 'text-gray-300 border-gray-600'
                }`}
              >
                Home
              </Link>

              {/* Divider */}
              <div className="h-px bg-gray-700"></div>

              {/* Skills */}
              <Link
                href="/skills"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  window.location.href = '/skills'
                }}
                className={`text-base sm:text-lg font-medium transition-colors py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg hover:bg-gray-800 ${
                  activePage === 'skills'
                    ? 'text-white'
                    : 'text-gray-300'
                }`}
              >
                Skills
              </Link>

              {/* About */}
              <Link
                href="/about"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  window.location.href = '/about'
                }}
                className={`text-base sm:text-lg font-medium transition-colors py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg hover:bg-gray-800 ${
                  activePage === 'about'
                    ? 'text-white'
                    : 'text-gray-300'
                }`}
              >
                About
              </Link>

              {/* Projects */}
              <Link
                href="/projects"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  window.location.href = '/projects'
                }}
                className={`text-base sm:text-lg font-medium transition-colors py-2.5 sm:py-3 px-4 sm:px-6 rounded-lg hover:bg-gray-800 ${
                  activePage === 'projects'
                    ? 'text-white'
                    : 'text-gray-300'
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