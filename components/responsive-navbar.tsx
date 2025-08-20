"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { Menu, X } from "lucide-react"

interface NavbarProps {
  showBackButton?: boolean
  backHref?: string
  backText?: string
}

export default function ResponsiveNavbar({ showBackButton = false, backHref = "/", backText = "BACK" }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const navLinks = [
    { href: "/", label: "HOME" },
    { href: "/event", label: "PACKAGES" },
    { href: "/event#testimonials", label: "TESTIMONIALS" },
  ]

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="absolute top-0 w-full z-50 p-4 md:p-6"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link
          href="/"
          className="font-display text-white text-lg md:text-xl tracking-wider hover:text-gold transition-colors"
        >
          <motion.div whileHover={{ scale: 1.05 }}>TICKETA</motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {showBackButton ? (
            <Link href={backHref} className="flex items-center gap-2 text-white/80 hover:text-gold transition-colors">
              <motion.div whileHover={{ x: -5 }} className="flex items-center gap-2">
                <span className="text-sm tracking-wide">{backText}</span>
              </motion.div>
            </Link>
          ) : (
            <div className="flex gap-6 text-white/80 text-sm tracking-wide">
              {navLinks.map((link) => (
                <motion.div key={link.href} whileHover={{ scale: 1.05, color: "var(--color-gold)" }}>
                  <Link href={link.href} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMenu}
          className="md:hidden text-white hover:text-gold transition-colors p-2"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/95 backdrop-blur-sm border-t border-gold/20 mt-4"
          >
            <div className="px-4 py-6 space-y-4">
              {showBackButton && (
                <Link
                  href={backHref}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-white/80 hover:text-gold transition-colors font-display tracking-wider"
                >
                  {backText}
                </Link>
              )}
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-white/80 hover:text-gold transition-colors font-display tracking-wider"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
