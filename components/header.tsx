'use client'

import Link from 'next/link'
import { useTheme } from 'next-themes'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { useState } from 'react'

export function Header() {
  const { theme, setTheme } = useTheme()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-bitcoin-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">₿</span>
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              HeirSats
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
            >
              Inicio
            </Link>
            <Link
              href="/templates"
              className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
            >
              Plantillas
            </Link>
            <Link
              href="/about"
              className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
            >
              Acerca de
            </Link>
            <Link
              href="/testnet"
              className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
            >
              Testnet
            </Link>
          </nav>

          {/* Theme Toggle & Mobile Menu */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              ) : (
                <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            <nav className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Inicio
              </Link>
              <Link
                href="/templates"
                className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Plantillas
              </Link>
              <Link
                href="/about"
                className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Acerca de
              </Link>
              <Link
                href="/testnet"
                className="text-gray-700 dark:text-gray-300 hover:text-bitcoin-500 dark:hover:text-bitcoin-400 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Testnet
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
