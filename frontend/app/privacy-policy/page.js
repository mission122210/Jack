"use client"

import Link from "next/link"
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PrivacyPolicyPage() {
  const handleWhatsAppClick = () => {
    window.open("https://wa.me/971581056204", "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <ArrowLeft size={20} />
              <span className="font-semibold">Back to Home</span>
            </Link>
            <Button onClick={handleWhatsAppClick} className="bg-primary hover:bg-primary/90">
              Contact Us
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Shield size={16} />
              <span>Your Privacy Matters</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Privacy Policy</h1>
            <p className="text-xl text-muted-foreground">Last updated: January 2025</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto space-y-12">
            {/* Introduction */}
            <div className="bg-card border border-border rounded-xl p-8">
              <p className="text-muted-foreground leading-relaxed">
                RAZA MEDIC Medical & Laboratory Equipment Repairing Co. L.L.C ("we," "our," or "us") is committed to
                protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your
                information when you visit our website or use our services.
              </p>
            </div>

            {/* Information We Collect */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Database className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Information We Collect</h2>
              </div>

              <div className="space-y-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Personal Information</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    We may collect personal information that you voluntarily provide to us when you:
                  </p>
                  <ul className="space-y-2 text-muted-foreground ml-6">
                    <li className="list-disc">Contact us through our website or WhatsApp</li>
                    <li className="list-disc">Request our services or quotes</li>
                    <li className="list-disc">Subscribe to our newsletter or updates</li>
                    <li className="list-disc">Provide feedback or testimonials</li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed mt-4">
                    This information may include: name, email address, phone number, company name, and service
                    requirements.
                  </p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Automatically Collected Information</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    When you visit our website, we may automatically collect certain information about your device,
                    including information about your web browser, IP address, time zone, and some of the cookies that
                    are installed on your device.
                  </p>
                </div>
              </div>
            </div>

            {/* How We Use Your Information */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <UserCheck className="text-accent" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">How We Use Your Information</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We use the information we collect or receive to:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Provide, operate, and maintain our services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Respond to your inquiries and provide customer support</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Send you service-related communications and updates</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Improve and personalize your experience</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Process transactions and send related information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Comply with legal obligations and protect our rights</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Data Security */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Lock className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Data Security</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed">
                  We implement appropriate technical and organizational security measures to protect your personal
                  information against unauthorized access, alteration, disclosure, or destruction. However, please note
                  that no method of transmission over the Internet or electronic storage is 100% secure, and we cannot
                  guarantee absolute security.
                </p>
              </div>
            </div>

            {/* Your Rights */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Eye className="text-accent" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Your Rights</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">You have the right to:</p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Access and receive a copy of your personal information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Request correction of inaccurate or incomplete information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Request deletion of your personal information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Object to or restrict the processing of your information</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Withdraw consent at any time where we rely on consent</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Contact Us */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Contact Us</h2>
              </div>

              <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-8">
                <p className="text-foreground leading-relaxed mb-4">
                  If you have any questions about this Privacy Policy or wish to exercise your rights, please contact
                  us:
                </p>
                <div className="space-y-2 text-foreground">
                  <p>
                    <strong>Email:</strong> Alirazabutt789@gmail.com
                  </p>
                  <p>
                    <strong>Phone:</strong> +971 58 105 6204
                  </p>
                  <p>
                    <strong>Address:</strong> Office 103-62, Al Murar, Deira, Dubai, UAE
                  </p>
                </div>
              </div>
            </div>

            {/* Updates */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Changes to This Privacy Policy</h3>
              <p className="text-muted-foreground leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the
                new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this
                Privacy Policy periodically for any changes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
