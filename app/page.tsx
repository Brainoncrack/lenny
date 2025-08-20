"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import TestimonialsCarousel from "@/components/testimonials-carousel"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" },
}

export default function HomePage() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const [spotsLeft] = useState(8) // Simulating 8% spots remaining

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const targetDate = new Date("2025-11-10T20:00:00").getTime()

    const timer = setInterval(() => {
      const now = new Date().getTime()
      const difference = targetDate - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute top-0 w-full z-50 p-4 md:p-6"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="font-display text-white text-lg md:text-xl tracking-wider cursor-pointer"
          >
            TICKETA
          </motion.div>
          <div className="hidden md:flex gap-6 text-white/80 text-sm tracking-wide">
            <motion.div whileHover={{ scale: 1.05, color: "var(--color-gold)" }}>
              <Link href="/event" className="hover:text-gold transition-colors">
                EVENT
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, color: "var(--color-gold)" }}>
              <Link href="/event#packages" className="hover:text-gold transition-colors">
                PACKAGES
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05, color: "var(--color-gold)" }}>
              <Link href="#testimonials" className="hover:text-gold transition-colors">
                TESTIMONIALS
              </Link>
            </motion.div>
          </div>
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-md border-t border-gold/20"
          >
            <div className="flex flex-col p-6 space-y-4">
              <Link
                href="/event"
                className="text-white/80 hover:text-gold transition-colors text-center py-2 tracking-wide"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                EVENT
              </Link>
              <Link
                href="/event#packages"
                className="text-white/80 hover:text-gold transition-colors text-center py-2 tracking-wide"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                PACKAGES
              </Link>
              <Link
                href="#testimonials"
                className="text-white/80 hover:text-gold transition-colors text-center py-2 tracking-wide"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                TESTIMONIALS
              </Link>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 md:px-6">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          <motion.div variants={scaleIn} className="mb-8 md:mb-12">
            <Image
              src="/lenny-kravitz-logo.png"
              alt="Lenny Kravitz"
              width={600}
              height={300}
              className="mx-auto filter brightness-0 invert w-full max-w-sm md:max-w-lg lg:max-w-xl"
              priority
            />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="font-display text-white/90 text-lg md:text-xl lg:text-2xl tracking-[0.1em] md:tracking-[0.2em] mb-6 md:mb-8 px-4"
          >
            EXCLUSIVE MEET & GREET EXPERIENCE
          </motion.h2>

          <motion.div variants={fadeInUp}>
            <Card className="bg-black/50 border-gold/30 backdrop-blur-sm p-4 md:p-8 mb-6 md:mb-8 mx-4 md:mx-0">
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="grid grid-cols-4 gap-2 md:gap-4 text-center"
              >
                {[
                  { value: timeLeft.days, label: "DAYS" },
                  { value: timeLeft.hours, label: "HOURS" },
                  { value: timeLeft.minutes, label: "MINUTES" },
                  { value: timeLeft.seconds, label: "SECONDS" },
                ].map((item, index) => (
                  <motion.div
                    key={item.label}
                    variants={{
                      initial: { opacity: 0, y: 20 },
                      animate: { opacity: 1, y: 0 },
                    }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <motion.div
                      key={item.value}
                      initial={{ scale: 1 }}
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 0.3 }}
                      className="text-xl md:text-3xl lg:text-4xl font-display text-gold mb-1 md:mb-2"
                    >
                      {item.value.toString().padStart(2, "0")}
                    </motion.div>
                    <div className="text-white/60 text-xs md:text-sm tracking-wider">{item.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp} className="mb-6 md:mb-8 px-4 md:px-0">
            <div className="flex items-center justify-center gap-2 mb-3">
              {spotsLeft <= 10 && (
                <motion.span
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                  className="text-gold text-base md:text-lg"
                >
                  ⚡
                </motion.span>
              )}
              <span className="text-white font-display tracking-wider text-sm md:text-base">
                {spotsLeft <= 10 ? "FEW SPOTS REMAINING" : `${spotsLeft}% SPOTS LEFT`}
              </span>
            </div>
            <div className="max-w-md mx-auto">
              <Progress value={spotsLeft} className="h-2 bg-white/20" />
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center px-4 md:px-0"
          >
            <Link href="/event">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gold hover:bg-gold/90 text-black font-display tracking-wider px-6 md:px-8 py-4 md:py-6 text-base md:text-lg transition-all duration-300 w-full sm:w-auto"
                >
                  VIEW PACKAGES
                </Button>
              </motion.div>
            </Link>
            <Link href="/payment">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-gold text-gold hover:bg-gold hover:text-black font-display tracking-wider px-6 md:px-8 py-4 md:py-6 text-base md:text-lg bg-transparent transition-all duration-300 w-full sm:w-auto"
                >
                  RESERVE SPOT
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8 md:mt-12 text-white/70 text-center px-4">
            <p className="font-display tracking-wider mb-2 text-sm md:text-base">NOVEMBER 10, 2025</p>
            <p className="text-xs md:text-sm tracking-wide">THE RITZ-CARLTON, LOS ANGELES</p>
          </motion.div>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="testimonials"
        className="py-16 md:py-24 px-4 md:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16"
          >
            <h3 className="font-display text-2xl md:text-3xl lg:text-4xl text-white tracking-wider mb-4">
              WHAT FANS ARE SAYING
            </h3>
            <p className="text-white/60 text-base md:text-lg max-w-2xl mx-auto px-4">
              Hear from fans who have experienced the magic of meeting Lenny Kravitz
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <TestimonialsCarousel />
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}
