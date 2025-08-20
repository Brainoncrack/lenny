"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import TestimonialsCarousel from "@/components/testimonials-carousel"
import Link from "next/link"
import { Check, Star, Crown, Zap } from "lucide-react"
import ResponsiveNavbar from "@/components/responsive-navbar"

const packages = [
  {
    id: "basic",
    name: "Basic Meet & Greet",
    price: "$299",
    icon: <Star className="w-6 h-6" />,
    description: "Essential meet & greet experience",
    features: [
      "Early entry into venue (after VIP ticket holders)",
      "Meet the artist + potential photo opportunity",
      "Signed poster or exclusive item",
      "Official merchandise bundle",
      "Event commemorative badge",
    ],
    popular: false,
  },
  {
    id: "enhanced",
    name: "Enhanced Meet & Greet",
    price: "$599",
    icon: <Zap className="w-6 h-6" />,
    description: "Premium experience with exclusive access",
    features: [
      "All Basic Meet & Greet benefits included",
      "Exclusive soundcheck access",
      "Private Q&A session with Lenny Kravitz",
      "Premium limited-edition merchandise",
      "Priority photo opportunity",
      "Complimentary refreshments",
    ],
    popular: true,
  },
  {
    id: "vip",
    name: "Premium VIP Meet & Greet",
    price: "$1,299",
    icon: <Crown className="w-6 h-6" />,
    description: "Ultimate luxury experience - Very Limited",
    features: [
      "All Enhanced Meet & Greet benefits included",
      "Exclusive access to artist's green room",
      "Extended personal time with Lenny",
      "VIP badge & premium lanyard",
      "Professional photo session",
      "Exclusive VIP merchandise collection",
      "Priority seating for any performances",
    ],
    popular: false,
    limited: true,
  },
]

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.2,
    },
  },
}

export default function EventPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      {/* Navigation */}
      <ResponsiveNavbar />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="pt-32 pb-16 px-6"
      >
        <motion.div variants={fadeInUp} initial="initial" animate="animate" className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-6xl text-white tracking-wider mb-6"
          >
            EXCLUSIVE MEET & GREET
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-display text-2xl md:text-3xl text-gold tracking-wider mb-8"
          >
            WITH LENNY KRAVITZ
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col md:flex-row items-center justify-center gap-8 text-white/80"
          >
            {["NOVEMBER 10, 2025", "THE RITZ-CARLTON, LOS ANGELES", "8:00 PM"].map((text, index) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-2 h-2 bg-gold rounded-full"></div>
                <span className="font-display tracking-wider">{text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.section>

      {/* Packages Section */}
      <section id="packages" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="font-display text-3xl md:text-4xl text-white tracking-wider mb-4">CHOOSE YOUR EXPERIENCE</h3>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
              Select from three exclusive packages designed to create unforgettable memories with the legendary Lenny
              Kravitz
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.id}
                variants={{
                  initial: { opacity: 0, y: 50 },
                  animate: { opacity: 1, y: 0 },
                }}
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.3 },
                }}
                className="relative"
              >
                <Card
                  className={`relative bg-black/50 border-2 backdrop-blur-sm transition-all duration-300 hover:border-gold/50 group ${
                    pkg.popular ? "border-gold/30 ring-2 ring-gold/20" : "border-white/20"
                  }`}
                >
                  {pkg.popular && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gold text-black font-display tracking-wider">
                        MOST POPULAR
                      </Badge>
                    </motion.div>
                  )}
                  {pkg.limited && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-red-600 text-white font-display tracking-wider">
                        LIMITED AVAILABILITY
                      </Badge>
                    </motion.div>
                  )}

                  <CardHeader className="text-center pb-4">
                    <motion.div
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="flex justify-center mb-4"
                    >
                      <div
                        className={`p-4 rounded-full ${pkg.popular ? "bg-gold/20 text-gold" : "bg-white/10 text-white"} group-hover:bg-gold/20 group-hover:text-gold transition-colors`}
                      >
                        {pkg.icon}
                      </div>
                    </motion.div>
                    <CardTitle className="font-display text-xl text-white tracking-wider mb-2">{pkg.name}</CardTitle>
                    <CardDescription className="text-white/60 mb-4">{pkg.description}</CardDescription>
                    <motion.div
                      initial={{ scale: 0.8 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="text-4xl font-display text-gold tracking-wider"
                    >
                      {pkg.price}
                    </motion.div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {pkg.features.map((feature, featureIndex) => (
                        <motion.li
                          key={featureIndex}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + featureIndex * 0.1 }}
                          className="flex items-start gap-3 text-white/80"
                        >
                          <Check className="w-5 h-5 text-gold mt-0.5 flex-shrink-0" />
                          <span className="text-sm leading-relaxed">{feature}</span>
                        </motion.li>
                      ))}
                    </ul>

                    <Link href="/payment">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          className={`w-full mt-6 font-display tracking-wider transition-all duration-300 ${
                            pkg.popular
                              ? "bg-gold hover:bg-gold/90 text-black"
                              : "bg-transparent border-2 border-white/30 text-white hover:border-gold hover:bg-gold hover:text-black"
                          }`}
                          size="lg"
                        >
                          SELECT PACKAGE
                        </Button>
                      </motion.div>
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <Card className="bg-black/30 border-gold/20 backdrop-blur-sm max-w-4xl mx-auto">
              <CardContent className="p-8">
                <h4 className="font-display text-xl text-gold tracking-wider mb-4">IMPORTANT INFORMATION</h4>
                <div className="grid md:grid-cols-2 gap-6 text-white/70 text-sm">
                  <div>
                    <h5 className="font-display text-white mb-2 tracking-wider">WHAT TO EXPECT</h5>
                    <ul className="space-y-1 text-left">
                      <li>• Professional photography allowed</li>
                      <li>• Meet & greet duration: 15-30 minutes</li>
                      <li>• All packages include event entry</li>
                      <li>• Age restriction: 16+ (under 18 with guardian)</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-display text-white mb-2 tracking-wider">VENUE DETAILS</h5>
                    <ul className="space-y-1 text-left">
                      <li>• Valet parking available</li>
                      <li>• Dress code: Smart casual to formal</li>
                      <li>• Doors open 1 hour before event</li>
                      <li>• No outside food or beverages</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        id="testimonials"
        className="py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h3 className="font-display text-3xl md:text-4xl text-white tracking-wider mb-4">WHAT FANS ARE SAYING</h3>
            <p className="text-white/60 text-lg max-w-2xl mx-auto">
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
