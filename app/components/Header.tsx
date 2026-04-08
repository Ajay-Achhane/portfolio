'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Menu, X } from 'lucide-react'

interface HeaderProps {
  activePage?: 'home' | 'skills' | 'about' | 'projects'
}

export default function Header({ activePage }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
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
            className="flex items-center space-x-2 sm:space-x-3 hover:opacity-80 transition-opacity"
          >
            <img 
              src="/assets/logo.jpeg" 
              alt="Ajay Logo" 
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
            />
            {/* <span className="text-xl sm:text-2xl font-bold text-white hover:text-gray-300 transition-colors">
              Ajay
            </span> */}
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
          className={`absolute right-0 top-14 sm:top-16 h-[calc(100%-3.5rem)] sm:h-[calc(100%-4rem)] w-72 sm:w-80 bg-black/95 backdrop-blur-xl border-l border-gray-800 shadow-2xl transition-transform duration-300 ease-in-out ${
            isMenuOpen
              ? 'translate-x-0'
              : 'translate-x-full'
          }`}
        >

          <div className="flex flex-col p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto h-full">

            {/* Navigation */}
            <nav className="flex flex-col space-y-2 sm:space-y-3 mt-8 sm:mt-10">

              {/* Home */}
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  router.push('/')
                }}
                className={`text-base sm:text-lg font-medium transition-all duration-200 py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:bg-gray-800 border-2 ${
                  activePage === 'home'
                    ? 'text-white bg-white/10 border-white/50 shadow-lg shadow-white/10'
                    : 'text-gray-300 border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Home</span>
                  {activePage === 'home' && (
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </div>
              </Link>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-2"></div>

              {/* Skills */}
              <Link
                href="/skills"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  router.push('/skills')
                }}
                className={`text-base sm:text-lg font-medium transition-all duration-200 py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:bg-gray-800 border-2 ${
                  activePage === 'skills'
                    ? 'text-white bg-white/10 border-white/50 shadow-lg shadow-white/10'
                    : 'text-gray-300 border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Skills</span>
                  {activePage === 'skills' && (
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </div>
              </Link>

              {/* About */}
              <Link
                href="/about"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  router.push('/about')
                }}
                className={`text-base sm:text-lg font-medium transition-all duration-200 py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:bg-gray-800 border-2 ${
                  activePage === 'about'
                    ? 'text-white bg-white/10 border-white/50 shadow-lg shadow-white/10'
                    : 'text-gray-300 border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>About</span>
                  {activePage === 'about' && (
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </div>
              </Link>

              {/* Projects */}
              <Link
                href="/projects"
                onClick={(e) => {
                  e.preventDefault()
                  closeMenu()
                  router.push('/projects')
                }}
                className={`text-base sm:text-lg font-medium transition-all duration-200 py-2.5 sm:py-3 px-4 sm:px-6 rounded-xl hover:bg-gray-800 border-2 ${
                  activePage === 'projects'
                    ? 'text-white bg-white/10 border-white/50 shadow-lg shadow-white/10'
                    : 'text-gray-300 border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Projects</span>
                  {activePage === 'projects' && (
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  )}
                </div>
              </Link>

            </nav>

            {/* Menu Footer */}
            <div className="mt-auto pt-6 border-t border-gray-800">
              <div className="flex items-center justify-between text-xs sm:text-sm text-gray-400">
                <span>© 2026 Ajay</span>
                <span>Portfolio v1.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}