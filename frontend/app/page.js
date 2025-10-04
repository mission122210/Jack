"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { Menu, X, Phone, MapPin, Award, ArrowRight, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Page() {
  const [scrollY, setScrollY] = useState(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const sectionRefs = useRef({})

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 },
    )

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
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
              <Link href="#services" className="text-sm text-slate-300 hover:text-white transition-colors">
                Services
              </Link>
              <Link href="#packages" className="text-sm text-slate-300 hover:text-white transition-colors">
                Packages
              </Link>
              <Link href="/license" className="text-sm text-slate-300 hover:text-white transition-colors">
                License
              </Link>
              <Link href="/about" className="text-sm text-slate-300 hover:text-white transition-colors">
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
                <Link href="#services" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Services
                </Link>
                <Link href="#packages" className="text-sm text-slate-300 hover:text-white transition-colors">
                  Packages
                </Link>
                <Link href="/license" className="text-sm text-slate-300 hover:text-white transition-colors">
                  License
                </Link>
                <Link href="/about" className="text-sm text-slate-300 hover:text-white transition-colors">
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

      {/* Hero Section with Parallax */}
      <section className="parallax-section relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="parallax-bg absolute inset-0"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            backgroundImage: "url('/modern-medical-equipment-laboratory-with-advanced-.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-900" />
        </div>

        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
              Medical Equipment Excellence in Dubai
            </h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto">
              Professional repair and maintenance services for medical and laboratory equipment
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Button
                onClick={handleWhatsAppClick}
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white text-lg px-8"
              >
                Get Started
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-lg px-8 border-slate-600 text-white hover:bg-slate-800 bg-transparent"
              >
                <Link href="/license">View License</Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-slate-400 rounded-full" />
          </div>
        </div>
      </section>

      {/* Company Info Section */}
      <section
        id="company-info"
        ref={(el) => (sectionRefs.current["company-info"] = el)}
        className={`py-20 bg-slate-800 transition-all duration-1000 ${
          visibleSections.has("company-info") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div
              className={`flex items-start gap-4 transition-all duration-700 delay-100 ${
                visibleSections.has("company-info") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <MapPin className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Location</h3>
                <p className="text-sm text-slate-300">
                  Waves Bay Danube Properties
                  <br />
                  3rd Floor, Liwan Dubai
                  <br />
                  PO Box 112387
                </p>
              </div>
            </div>

            <div
              className={`flex items-start gap-4 transition-all duration-700 delay-300 ${
                visibleSections.has("company-info") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="p-3 bg-sky-500/10 rounded-lg">
                <Phone className="text-sky-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Contact</h3>
                <p className="text-sm text-slate-300">
                  Mobile: +971 58 105 6204
                  <br />
                  Available 24/7
                </p>
              </div>
            </div>

            <div
              className={`flex items-start gap-4 transition-all duration-700 delay-500 ${
                visibleSections.has("company-info") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="p-3 bg-blue-500/10 rounded-lg">
                <Award className="text-blue-400" size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-white mb-2">Licensed</h3>
                <p className="text-sm text-slate-300">
                  Dubai DET Approved
                  <br />
                  License No. 1440394
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section
        id="services"
        ref={(el) => (sectionRefs.current["services"] = el)}
        className={`py-32 bg-slate-900 relative overflow-hidden transition-all duration-1000 ${
          visibleSections.has("services") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            transform: `translateY(${scrollY * 0.2}px)`,
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              visibleSections.has("services") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Core Values</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Delivering excellence in medical equipment services across Dubai
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-16 max-w-5xl mx-auto">
            <div
              className={`space-y-4 transition-all duration-700 delay-200 ${
                visibleSections.has("services") ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="text-6xl font-bold text-blue-500/20">01</div>
              <h3 className="text-2xl font-semibold text-white">Expert Technicians</h3>
              <p className="text-slate-300 leading-relaxed">
                Our certified professionals bring years of experience in medical and laboratory equipment repair,
                ensuring your devices operate at peak performance.
              </p>
            </div>

            <div
              className={`space-y-4 transition-all duration-700 delay-400 ${
                visibleSections.has("services") ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="text-6xl font-bold text-sky-500/20">02</div>
              <h3 className="text-2xl font-semibold text-white">Rapid Response</h3>
              <p className="text-slate-300 leading-relaxed">
                We understand the critical nature of medical equipment. Our team provides swift diagnosis and repair
                services to minimize downtime.
              </p>
            </div>

            <div
              className={`space-y-4 transition-all duration-700 delay-600 ${
                visibleSections.has("services") ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
              }`}
            >
              <div className="text-6xl font-bold text-blue-500/20">03</div>
              <h3 className="text-2xl font-semibold text-white">Quality Assurance</h3>
              <p className="text-slate-300 leading-relaxed">
                Every repair undergoes rigorous testing and quality checks to meet international standards and
                manufacturer specifications.
              </p>
            </div>

            <div
              className={`space-y-4 transition-all duration-700 delay-700 ${
                visibleSections.has("services") ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
              }`}
            >
              <div className="text-6xl font-bold text-sky-500/20">04</div>
              <h3 className="text-2xl font-semibold text-white">Comprehensive Coverage</h3>
              <p className="text-slate-300 leading-relaxed">
                From diagnostic equipment to laboratory instruments, we service a wide range of medical devices with
                precision and care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section
        id="packages"
        ref={(el) => (sectionRefs.current["packages"] = el)}
        className={`py-32 bg-slate-800 relative transition-all duration-1000 ${
          visibleSections.has("packages") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div
            className={`text-center mb-20 transition-all duration-700 ${
              visibleSections.has("packages") ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Service Packages</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Choose the perfect maintenance plan for your medical equipment needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* Basic Package */}
            <div
              className={`bg-slate-900 border border-slate-700 rounded-xl p-8 hover:border-blue-500 transition-all duration-700 hover:shadow-2xl hover:shadow-blue-500/10 group delay-100 ${
                visibleSections.has("packages") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Basic Care</h3>
                <p className="text-slate-400">Essential maintenance for small clinics</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">AED 2,500</span>
                  <span className="text-slate-400">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Quarterly equipment inspection</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Basic calibration services</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Emergency support (business hours)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Up to 5 equipment units</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-blue-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Maintenance reports</span>
                </li>
              </ul>

              <Button
                onClick={handleWhatsAppClick}
                variant="outline"
                className="w-full group-hover:bg-blue-500 group-hover:text-white transition-all border-slate-600 text-white bg-transparent"
              >
                Get Started
              </Button>
            </div>

            {/* Professional Package */}
            <div
              className={`bg-gradient-to-b from-blue-600 to-sky-600 border-2 border-blue-400 rounded-xl p-8 relative hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-700 group scale-105 delay-300 ${
                visibleSections.has("packages") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-sky-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </div>

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
                <p className="text-blue-50">Comprehensive care for medical facilities</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">AED 5,500</span>
                  <span className="text-blue-50">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-white mt-1 flex-shrink-0" size={20} />
                  <span className="text-blue-50">Monthly equipment inspection</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-white mt-1 flex-shrink-0" size={20} />
                  <span className="text-blue-50">Advanced calibration & testing</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-white mt-1 flex-shrink-0" size={20} />
                  <span className="text-blue-50">24/7 emergency support</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-white mt-1 flex-shrink-0" size={20} />
                  <span className="text-blue-50">Up to 15 equipment units</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-white mt-1 flex-shrink-0" size={20} />
                  <span className="text-blue-50">Priority parts replacement</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-white mt-1 flex-shrink-0" size={20} />
                  <span className="text-blue-50">Detailed compliance reports</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-white mt-1 flex-shrink-0" size={20} />
                  <span className="text-blue-50">Preventive maintenance planning</span>
                </li>
              </ul>

              <Button onClick={handleWhatsAppClick} className="w-full bg-white text-blue-600 hover:bg-blue-50">
                Get Started
              </Button>
            </div>

            {/* Enterprise Package */}
            <div
              className={`bg-slate-900 border border-slate-700 rounded-xl p-8 hover:border-sky-500 transition-all duration-700 hover:shadow-2xl hover:shadow-sky-500/10 group delay-500 ${
                visibleSections.has("packages") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-white mb-2">Enterprise</h3>
                <p className="text-slate-400">Complete solution for hospitals & labs</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-bold text-white">AED 12,000</span>
                  <span className="text-slate-400">/month</span>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Weekly equipment inspection</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Premium calibration services</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">24/7 dedicated support team</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Unlimited equipment units</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Immediate parts replacement</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Comprehensive compliance documentation</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Dedicated account manager</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Custom SLA agreements</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="text-sky-400 mt-1 flex-shrink-0" size={20} />
                  <span className="text-slate-300">Staff training programs</span>
                </li>
              </ul>

              <Button
                onClick={handleWhatsAppClick}
                variant="outline"
                className="w-full group-hover:bg-sky-500 group-hover:text-white transition-all border-slate-600 text-white bg-transparent"
              >
                Get Started
              </Button>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-400">
              All packages include genuine parts and certified technicians. Custom packages available upon request.
            </p>
          </div>
        </div>
      </section>

      {/* Image Showcase Section */}
      <section
        id="equipment-showcase"
        ref={(el) => (sectionRefs.current["equipment-showcase"] = el)}
        className={`py-32 bg-slate-900 relative overflow-hidden transition-all duration-1000 ${
          visibleSections.has("equipment-showcase") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8">
          <div
            className={`text-center mb-16 transition-all duration-700 ${
              visibleSections.has("equipment-showcase") ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">State-of-the-Art Equipment Service</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              We service and maintain the most advanced medical and laboratory equipment
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            <div
              className={`group relative rounded-xl overflow-hidden transition-all duration-700 delay-100 ${
                visibleSections.has("equipment-showcase") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="aspect-[4/3] w-full">
                <img
                  src="/medical-diagnostic-equipment-mri-ct-scan-machine-i.jpg"
                  alt="Diagnostic Equipment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Diagnostic Equipment</h3>
                  <p className="text-slate-300 text-sm">MRI, CT, X-Ray Systems</p>
                </div>
              </div>
            </div>

            <div
              className={`group relative rounded-xl overflow-hidden transition-all duration-700 delay-200 ${
                visibleSections.has("equipment-showcase") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="aspect-[4/3] w-full">
                <img
                  src="/laboratory-equipment-microscope-centrifuge-analyze.jpg"
                  alt="Laboratory Equipment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Laboratory Instruments</h3>
                  <p className="text-slate-300 text-sm">Analyzers, Microscopes, Centrifuges</p>
                </div>
              </div>
            </div>

            <div
              className={`group relative rounded-xl overflow-hidden transition-all duration-700 delay-300 ${
                visibleSections.has("equipment-showcase") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="aspect-[4/3] w-full">
                <img
                  src="/patient-monitoring-equipment-vital-signs-medical-d.jpg"
                  alt="Monitoring Equipment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Patient Monitoring</h3>
                  <p className="text-slate-300 text-sm">Vital Signs, ECG, Ventilators</p>
                </div>
              </div>
            </div>

            <div
              className={`group relative rounded-xl overflow-hidden transition-all duration-700 delay-400 ${
                visibleSections.has("equipment-showcase") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="aspect-[4/3] w-full">
                <img
                  src="/surgical-equipment-operating-room-medical-instrume.jpg"
                  alt="Surgical Equipment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Surgical Instruments</h3>
                  <p className="text-slate-300 text-sm">Operating Room Equipment</p>
                </div>
              </div>
            </div>

            <div
              className={`group relative rounded-xl overflow-hidden transition-all duration-700 delay-500 ${
                visibleSections.has("equipment-showcase") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="aspect-[4/3] w-full">
                <img
                  src="/ultrasound-machine-medical-imaging-equipment-sonog.jpg"
                  alt="Imaging Equipment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Imaging Systems</h3>
                  <p className="text-slate-300 text-sm">Ultrasound, Doppler, Echo</p>
                </div>
              </div>
            </div>

            <div
              className={`group relative rounded-xl overflow-hidden transition-all duration-700 delay-600 ${
                visibleSections.has("equipment-showcase") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <div className="aspect-[4/3] w-full">
                <img
                  src="/dental-equipment-medical-chair-x-ray-sterilization.jpg"
                  alt="Dental Equipment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent flex items-end p-6">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Dental Equipment</h3>
                  <p className="text-slate-300 text-sm">Chairs, X-Ray, Sterilization</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section
        id="cta"
        ref={(el) => (sectionRefs.current["cta"] = el)}
        className={`py-20 bg-gradient-to-r from-blue-600 to-sky-600 relative overflow-hidden transition-all duration-1000 ${
          visibleSections.has("cta") ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,white,transparent_70%)]" />
        </div>

        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to Service Your Equipment?</h2>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Contact us today for professional medical equipment repair and maintenance services
          </p>
          <Button
            onClick={handleWhatsAppClick}
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8"
          >
            Connect on WhatsApp
            <ArrowRight className="ml-2" size={20} />
          </Button>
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
                <Link href="#services" className="block text-sm text-slate-400 hover:text-white transition-colors">
                  Services
                </Link>
                <Link href="#packages" className="block text-sm text-slate-400 hover:text-white transition-colors">
                  Packages
                </Link>
                <Link href="/license" className="block text-sm text-slate-400 hover:text-white transition-colors">
                  License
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
