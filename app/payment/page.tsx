"use client"

import type React from "react"
import ResponsiveNavbar from "@/components/responsive-navbar"
import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Upload, Copy, Check, CreditCard, Smartphone, Loader2 } from "lucide-react"
import { sendReservationEmail, sendAutoReplyEmail, type EmailData } from "@/lib/emailjs"
import { uploadImageToImgBB, validateImageFile } from "@/lib/imgbb"

const packages = {
  basic: { name: "Basic Meet & Greet", price: "$299" },
  enhanced: { name: "Enhanced Meet & Greet", price: "$599" },
  vip: { name: "Premium VIP Meet & Greet", price: "$1,299" },
}

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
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

export default function PaymentPage() {
  const [selectedPackage, setSelectedPackage] = useState("")
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  })
  const [paymentProof, setPaymentProof] = useState<File | null>(null)
  const [copiedAddress, setCopiedAddress] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [uploadError, setUploadError] = useState("")
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")

  const paymentAddresses = {
    cashapp: "$LennyKravitzOfficial",
    paypal: "payments@lennykravitzexclusive.com",
  }

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopiedAddress(type)
    setSelectedPaymentMethod(type)
    setTimeout(() => setCopiedAddress(""), 2000)
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      const validation = validateImageFile(file)

      if (!validation.valid) {
        setUploadError(validation.error || "Invalid file")
        return
      }

      setPaymentProof(file)
      setUploadError("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setUploadError("")

    try {
      console.log("[v0] Starting form submission process")

      let paymentProofUrl = ""

      // Upload image to ImgBB if provided
      if (paymentProof) {
        console.log("[v0] Uploading payment proof to ImgBB")
        paymentProofUrl = (await uploadImageToImgBB(paymentProof)) || ""

        if (!paymentProofUrl) {
          throw new Error("Failed to upload payment proof. Please try again.")
        }
        console.log("[v0] Payment proof uploaded successfully:", paymentProofUrl)
      }

      // Prepare email data
      const emailData: EmailData = {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        ticketTier: packages[selectedPackage as keyof typeof packages]?.name || selectedPackage,
        paymentMethod: selectedPaymentMethod === "cashapp" ? "CashApp" : "PayPal",
        paymentProofUrl,
        message: formData.specialRequests || "No special requests",
      }

      console.log("[v0] Sending email with data:", emailData)

      // Send email via EmailJS
      const emailSent = await sendReservationEmail(emailData)

      if (!emailSent) {
        throw new Error("Failed to send reservation email. Please try again.")
      }

      console.log("[v0] Email sent successfully")

      console.log("[v0] Sending auto-reply email")
      await sendAutoReplyEmail(formData.email, `${formData.firstName} ${formData.lastName}`)

      setIsSubmitted(true)
    } catch (error) {
      console.error("[v0] Form submission error:", error)
      setUploadError(error instanceof Error ? error.message : "An error occurred. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-black/50 border-gold/30 backdrop-blur-sm max-w-2xl w-full">
            <CardContent className="p-12 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: "spring" }}
                className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <Check className="w-8 h-8 text-gold" />
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="font-display text-2xl text-white tracking-wider mb-4"
              >
                RESERVATION SUBMITTED
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="text-white/70 mb-6 leading-relaxed"
              >
                Thank you for your reservation! We have received your payment proof and will verify it within 24 hours.
                You will receive a confirmation email once your payment is verified.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}>
                <Badge className="bg-gold/20 text-gold border-gold/30 mb-6">Status: Pending Verification</Badge>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="space-y-3"
              >
                <Link href="/">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button className="w-full bg-gold hover:bg-gold/90 text-black font-display tracking-wider">
                      RETURN TO HOME
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/event">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="outline"
                      className="w-full border-gold text-gold hover:bg-gold hover:text-black font-display tracking-wider bg-transparent"
                    >
                      VIEW OTHER PACKAGES
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black">
      <ResponsiveNavbar showBackButton={true} backHref="/event" backText="BACK TO PACKAGES" />

      <div className="pt-24 md:pt-32 pb-16 px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 md:mb-12"
          >
            <h1 className="font-display text-2xl md:text-3xl lg:text-4xl text-white tracking-wider mb-4">
              SECURE YOUR SPOT
            </h1>
            <p className="text-white/60 text-base md:text-lg px-4">
              Complete your reservation for the exclusive Lenny Kravitz meet & greet experience
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid lg:grid-cols-2 gap-6 md:gap-8"
          >
            {/* Payment Instructions */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-black/50 border-gold/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-display text-lg md:text-xl text-white tracking-wider flex items-center gap-2">
                    <CreditCard className="w-5 h-5 text-gold" />
                    PAYMENT INSTRUCTIONS
                  </CardTitle>
                  <CardDescription className="text-white/60 text-sm md:text-base">
                    Send payment to one of the addresses below, then upload your payment proof
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 md:space-y-6">
                  {/* CashApp */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-3 md:p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <Smartphone className="w-4 md:w-5 h-4 md:h-5 text-green-400" />
                        <span className="font-display text-white tracking-wider text-sm md:text-base">CASHAPP</span>
                      </div>
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-green-400/30 text-green-400 hover:bg-green-400 hover:text-black bg-transparent text-xs md:text-sm"
                          onClick={() => copyToClipboard(paymentAddresses.cashapp, "cashapp")}
                        >
                          {copiedAddress === "cashapp" ? (
                            <Check className="w-3 md:w-4 h-3 md:h-4" />
                          ) : (
                            <Copy className="w-3 md:w-4 h-3 md:h-4" />
                          )}
                        </Button>
                      </motion.div>
                    </div>
                    <p className="font-mono text-sm md:text-lg text-white bg-black/30 p-2 md:p-3 rounded border break-all">
                      {paymentAddresses.cashapp}
                    </p>
                  </motion.div>

                  {/* PayPal */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-3 md:p-4 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-4 md:w-5 h-4 md:h-5 text-blue-400" />
                        <span className="font-display text-white tracking-wider text-sm md:text-base">PAYPAL</span>
                      </div>
                      <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-blue-400/30 text-blue-400 hover:bg-blue-400 hover:text-black bg-transparent text-xs md:text-sm"
                          onClick={() => copyToClipboard(paymentAddresses.paypal, "paypal")}
                        >
                          {copiedAddress === "paypal" ? (
                            <Check className="w-3 md:w-4 h-3 md:h-4" />
                          ) : (
                            <Copy className="w-3 md:w-4 h-3 md:h-4" />
                          )}
                        </Button>
                      </motion.div>
                    </div>
                    <p className="font-mono text-sm md:text-lg text-white bg-black/30 p-2 md:p-3 rounded border break-all">
                      {paymentAddresses.paypal}
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="p-3 md:p-4 bg-gold/10 border border-gold/30 rounded-lg"
                  >
                    <h4 className="font-display text-gold tracking-wider mb-2 text-sm md:text-base">IMPORTANT</h4>
                    <ul className="text-white/70 text-xs md:text-sm space-y-1">
                      <li>• Include your full name in the payment note</li>
                      <li>• Take a clear screenshot of the completed transaction</li>
                      <li>• Payment verification takes up to 24 hours</li>
                      <li>• Spots are held for 48 hours pending verification</li>
                    </ul>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Reservation Form */}
            <motion.div variants={fadeInUp}>
              <Card className="bg-black/50 border-gold/30 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-display text-lg md:text-xl text-white tracking-wider">
                    RESERVATION DETAILS
                  </CardTitle>
                  <CardDescription className="text-white/60 text-sm md:text-base">
                    Complete your information and upload payment proof
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    {/* Package Selection */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                      className="space-y-2"
                    >
                      <Label className="text-white font-display tracking-wider text-sm md:text-base">
                        PACKAGE SELECTION
                      </Label>
                      <Select value={selectedPackage} onValueChange={setSelectedPackage}>
                        <SelectTrigger className="bg-black/30 border-white/20 text-white">
                          <SelectValue placeholder="Select your package" />
                        </SelectTrigger>
                        <SelectContent className="bg-black border-white/20">
                          {Object.entries(packages).map(([key, pkg]) => (
                            <SelectItem key={key} value={key} className="text-white hover:bg-white/10">
                              {pkg.name} - {pkg.price}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </motion.div>

                    {/* Personal Information */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                    >
                      <div className="space-y-2">
                        <Label className="text-white font-display tracking-wider text-sm md:text-base">
                          FIRST NAME
                        </Label>
                        <Input
                          className="bg-black/30 border-white/20 text-white"
                          value={formData.firstName}
                          onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white font-display tracking-wider text-sm md:text-base">LAST NAME</Label>
                        <Input
                          className="bg-black/30 border-white/20 text-white"
                          value={formData.lastName}
                          onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                          required
                        />
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 }}
                      className="space-y-2"
                    >
                      <Label className="text-white font-display tracking-wider text-sm md:text-base">
                        EMAIL ADDRESS
                      </Label>
                      <Input
                        type="email"
                        className="bg-black/30 border-white/20 text-white"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className="space-y-2"
                    >
                      <Label className="text-white font-display tracking-wider text-sm md:text-base">
                        PHONE NUMBER
                      </Label>
                      <Input
                        type="tel"
                        className="bg-black/30 border-white/20 text-white"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </motion.div>

                    {/* Payment Proof Upload */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                      className="space-y-2"
                    >
                      <Label className="text-white font-display tracking-wider text-sm md:text-base">
                        PAYMENT PROOF
                      </Label>
                      <motion.div
                        whileHover={{ borderColor: "var(--color-gold)" }}
                        className="border-2 border-dashed border-white/20 rounded-lg p-4 md:p-6 text-center hover:border-gold/50 transition-colors"
                      >
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileUpload}
                          className="hidden"
                          id="payment-proof"
                          required
                        />
                        <label htmlFor="payment-proof" className="cursor-pointer">
                          <Upload className="w-6 md:w-8 h-6 md:h-8 text-white/40 mx-auto mb-2" />
                          <p className="text-white/60 mb-1 text-sm md:text-base">
                            {paymentProof ? paymentProof.name : "Upload payment screenshot"}
                          </p>
                          <p className="text-white/40 text-xs md:text-sm">PNG, JPG up to 32MB</p>
                        </label>
                      </motion.div>
                      {uploadError && <p className="text-red-400 text-sm mt-2">{uploadError}</p>}
                    </motion.div>

                    {/* Special Requests */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 }}
                      className="space-y-2"
                    >
                      <Label className="text-white font-display tracking-wider text-sm md:text-base">
                        SPECIAL REQUESTS (OPTIONAL)
                      </Label>
                      <Textarea
                        className="bg-black/30 border-white/20 text-white resize-none"
                        rows={3}
                        placeholder="Any special accommodations or requests..."
                        value={formData.specialRequests}
                        onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8 }}
                      whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                      whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                    >
                      <Button
                        type="submit"
                        className="w-full bg-gold hover:bg-gold/90 text-black font-display tracking-wider py-4 md:py-6 text-base md:text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={!selectedPackage || !paymentProof || isSubmitting}
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            SUBMITTING...
                          </div>
                        ) : (
                          "SUBMIT RESERVATION"
                        )}
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
