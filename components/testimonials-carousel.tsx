"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

const testimonials = [
  {
    id: 1,
    name: "Sarah W.",
    location: "Los Angeles, CA",
    avatar: "/smiling-woman.png",
    rating: 5,
    quote:
      "Meeting Lenny was a dream come true. His energy is unmatched and the entire experience was absolutely magical!",
  },
  {
    id: 2,
    name: "Marcus T.",
    location: "New York, NY",
    avatar: "/happy-man.png",
    rating: 5,
    quote: "The VIP experience exceeded all expectations. Lenny was so genuine and down-to-earth. Worth every penny!",
  },
  {
    id: 3,
    name: "Jennifer L.",
    location: "Miami, FL",
    avatar: "/professional-woman.png",
    rating: 5,
    quote: "I've been a fan for 30 years and this meet & greet was the highlight of my life. Lenny is a true legend!",
  },
  {
    id: 4,
    name: "David R.",
    location: "Chicago, IL",
    avatar: "/man-casual.png",
    rating: 5,
    quote: "The soundcheck access was incredible. Hearing Lenny perform up close was an unforgettable experience.",
  },
  {
    id: 5,
    name: "Maria S.",
    location: "Austin, TX",
    avatar: "/young-woman.png",
    rating: 5,
    quote: "Professional, organized, and absolutely worth it. The merchandise was amazing and Lenny was so kind!",
  },
  {
    id: 6,
    name: "Robert K.",
    location: "Seattle, WA",
    avatar: "/older-man.png",
    rating: 5,
    quote:
      "As a musician myself, meeting Lenny was inspiring. He shared some great insights about his creative process.",
  },
]

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <div className="relative max-w-4xl mx-auto">
      {/* Main Testimonial Display */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="px-4"
          >
            <Card className="bg-black/50 border-2 border-gold/30 backdrop-blur-sm">
              <CardContent className="p-8 text-center">
                {/* Avatar */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="mb-6"
                >
                  <Avatar className="w-20 h-20 mx-auto border-2 border-gold/50">
                    <AvatarImage
                      src={testimonials[currentIndex].avatar || "/placeholder.svg"}
                      alt={testimonials[currentIndex].name}
                    />
                    <AvatarFallback className="bg-gold/20 text-gold font-display text-lg">
                      {testimonials[currentIndex].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </motion.div>

                {/* Stars */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex justify-center gap-1 mb-6"
                >
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <Star className="w-5 h-5 fill-gold text-gold" />
                    </motion.div>
                  ))}
                </motion.div>

                {/* Quote */}
                <motion.blockquote
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-white/90 text-lg leading-relaxed mb-6 italic"
                >
                  "{testimonials[currentIndex].quote}"
                </motion.blockquote>

                {/* Attribution */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}>
                  <div className="text-gold font-display tracking-wider">— {testimonials[currentIndex].name}</div>
                  <div className="text-white/60 text-sm mt-1">{testimonials[currentIndex].location}</div>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-center items-center gap-4 mt-8">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="border-gold/30 text-gold hover:bg-gold hover:text-black bg-transparent"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </motion.div>

        {/* Dots Indicator */}
        <div className="flex gap-2">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => goToTestimonial(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? "bg-gold" : "bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>

        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="border-gold/30 text-gold hover:bg-gold hover:text-black bg-transparent"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </motion.div>
      </div>

      {/* Auto-play indicator */}
      <div className="text-center mt-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="text-white/40 hover:text-white/60 text-xs font-display tracking-wider transition-colors"
        >
          {isAutoPlaying ? "PAUSE AUTO-PLAY" : "RESUME AUTO-PLAY"}
        </motion.button>
      </div>
    </div>
  )
}
