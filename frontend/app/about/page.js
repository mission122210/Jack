"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X, Phone, MapPin, Award, ArrowRight, Users, Target, Shield, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function AboutPage() {
  const [scrollY, setScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleWhatsAppClick = () => {
    window.open("https://wa.me/971581056204", "_blank")
  }

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="text-xl font-bold text-white">
              RAZA MEDIC
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <Link href="/#services" className="text-sm text-slate-300 hover:text-white transition-colors">
                Services
              </Link>
              <Link href="/#packages" className="text-sm text-slate-300 hover:text-white transition-colors">
                Packages
              </Link>
              <Link href="/license" className="text-sm text-slate-300 hover:text-white transition-colors">
                License
              </Link>
              <Link href="/about" className="text-sm text-white font-semibold">
                About
              </Link>
              <Button onClick={handleWhatsAppClick} className="bg-blue-500 hover:bg-blue-600 text-white">
                Contact Us
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-slate-700">
              <div className="flex flex-col gap-4">
                <Link href="/#services" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Services
                </Link>
                <Link href="/#packages" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Packages
                </Link>
                <Link href="/license" className="text-sm text-slate-300 hover:text-white transition-colors">
                  License
                </Link>
                <Link href="/about" className="text-sm text-white font-semibold">
                  About
                </Link>
                <Button onClick={handleWhatsAppClick} className="bg-blue-500 hover:bg-blue-600 text-white w-full">
                  Contact Us
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.3}px)`,
            backgroundImage: "url('/professional-medical-technicians-working-on-equipm.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-900" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">About RAZA MEDIC</h1>
            <p className="text-xl text-slate-300 leading-relaxed">
              Your trusted partner for medical and laboratory equipment repair and maintenance services in Dubai
            </p>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  RAZA MEDIC Medical & Laboratory Equipment Repairing Co. L.L.C was established with a clear mission: to
                  provide exceptional repair and maintenance services for medical and laboratory equipment across Dubai
                  and the UAE.
                </p>
                <p>
                  As a fully licensed company by the Department of Economy and Tourism, Dubai (License No. 1440394), we
                  have built our reputation on technical excellence, rapid response times, and unwavering commitment to
                  quality.
                </p>
                <p>
                  Our team of certified technicians brings decades of combined experience in servicing a wide range of
                  medical devices, from diagnostic equipment to laboratory instruments, ensuring healthcare facilities
                  can operate without interruption.
                </p>
              </div>
            </div>

            <div className="relative h-96 rounded-xl overflow-hidden">
              <img src="/medical-equipment-repair-technician-working-on-dia.jpg" alt="Our Team" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-slate-900 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            transform: `translateY(${scrollY * 0.15}px)`,
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Choose Us</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Our commitment to excellence sets us apart in the medical equipment service industry
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition-all duration-300">
              <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6">
                <Users className="text-blue-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Expert Team</h3>
              <p className="text-slate-300 leading-relaxed">
                Certified technicians with extensive experience in medical equipment repair and maintenance
              </p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 hover:border-sky-500 transition-all duration-300">
              <div className="w-16 h-16 bg-sky-500/10 rounded-lg flex items-center justify-center mb-6">
                <Clock className="text-sky-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">24/7 Support</h3>
              <p className="text-slate-300 leading-relaxed">
                Round-the-clock emergency support to minimize equipment downtime and ensure continuity
              </p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition-all duration-300">
              <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6">
                <Shield className="text-blue-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Quality Assured</h3>
              <p className="text-slate-300 leading-relaxed">
                Rigorous testing and quality checks to meet international standards and specifications
              </p>
            </div>

            <div className="bg-slate-800 border border-slate-700 rounded-xl p-8 hover:border-sky-500 transition-all duration-300">
              <div className="w-16 h-16 bg-sky-500/10 rounded-lg flex items-center justify-center mb-6">
                <Target className="text-sky-400" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Licensed & Certified</h3>
              <p className="text-slate-300 leading-relaxed">
                Fully licensed by Dubai DET with all necessary certifications and compliance
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-sky-600">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-white mb-2">500+</div>
              <div className="text-blue-100">Equipment Serviced</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">50+</div>
              <div className="text-blue-100">Healthcare Facilities</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">24/7</div>
              <div className="text-blue-100">Emergency Support</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-white mb-2">100%</div>
              <div className="text-blue-100">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Contact */}
      <section className="py-20 bg-slate-800">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-white mb-4">Visit Our Office</h2>
              <p className="text-xl text-slate-300">Located in the heart of Dubai, we're here to serve you</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="text-blue-400" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-2">Address</h3>
                <p className="text-sm text-slate-300">
                  Waves Bay Danube Properties
                  <br />
                  3rd Floor, Liwan Dubai
                  <br />
                  PO Box 112387
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-sky-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Phone className="text-sky-400" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-2">Phone</h3>
                <p className="text-sm text-slate-300">
                  +971 58 105 6204
                  <br />
                  Available 24/7
                </p>
              </div>

              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 text-center">
                <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="text-blue-400" size={24} />
                </div>
                <h3 className="font-semibold text-white mb-2">License</h3>
                <p className="text-sm text-slate-300">
                  Dubai DET Approved
                  <br />
                  License No. 1440394
                </p>
              </div>
            </div>

            <div className="text-center mt-12">
              <Button
                onClick={handleWhatsAppClick}
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white text-lg px-8"
              >
                Contact Us on WhatsApp
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-white mb-4">RAZA MEDIC</h3>
              <p className="text-sm text-slate-400">Medical & Laboratory Equipment Repairing Co. L.L.C</p>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/#services" className="block text-sm text-slate-400 hover:text-white transition-colors">
                  Services
                </Link>
                <Link href="/#packages" className="block text-sm text-slate-400 hover:text-white transition-colors">
                  Packages
                </Link>
                <Link href="/license" className="block text-sm text-slate-400 hover:text-white transition-colors">
                  License
                </Link>
                <Link href="/about" className="block text-sm text-slate-400 hover:text-white transition-colors">
                  About
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <div className="space-y-2">
                <Link
                  href="/privacy-policy"
                  className="block text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/terms-conditions"
                  className="block text-sm text-slate-400 hover:text-white transition-colors"
                >
                  Terms & Conditions
                </Link>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Contact</h4>
              <div className="space-y-2 text-sm text-slate-400">
                <p>+971 58 105 6204</p>
                <p>PO Box 112387</p>
                <p>Dubai, UAE</p>
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 text-center text-sm text-slate-400">
            <p>&copy; 2025 RAZA MEDIC Medical & Laboratory Equipment Repairing Co. L.L.C. All rights reserved.</p>
            <p className="mt-2">License No. 1440394 | Issued by Department of Economy and Tourism, Dubai</p>
          </div>
        </div>
      </footer>
    </div>
  )
}