"use client"

import Link from "next/link"
import { ArrowLeft, FileText, AlertCircle, Scale, Shield, Ban, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function TermsConditionsPage() {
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
              <FileText size={16} />
              <span>Legal Agreement</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Terms & Conditions</h1>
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
                These Terms and Conditions ("Terms") govern your use of services provided by RAZA MEDIC Medical &
                Laboratory Equipment Repairing Co. L.L.C ("Company," "we," "our," or "us"). By engaging our services,
                you agree to be bound by these Terms.
              </p>
            </div>

            {/* Services */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Services Provided</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We provide professional repair, maintenance, and calibration services for medical and laboratory
                  equipment. Our services include:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Equipment inspection and diagnostics</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Repair and replacement of parts</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Preventive maintenance programs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Calibration and testing services</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Emergency repair support</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Service Agreement */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <FileText className="text-accent" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Service Agreement</h2>
              </div>

              <div className="space-y-6">
                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Quotations and Acceptance</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All quotations are valid for 30 days from the date of issue. Services commence upon written
                    acceptance of our quotation and receipt of any required deposit. Quotations are based on the
                    information provided and may be subject to adjustment following equipment inspection.
                  </p>
                </div>

                <div className="bg-card border border-border rounded-xl p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-3">Service Delivery</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We will make reasonable efforts to complete services within the estimated timeframe. However,
                    delivery times are estimates only and may be affected by factors beyond our control, including parts
                    availability and equipment condition.
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Terms */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <DollarSign className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Payment Terms</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <ul className="space-y-4 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <strong className="text-foreground">Payment Schedule:</strong> Payment terms will be specified in
                      your service agreement. Standard terms are 50% deposit and 50% upon completion.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <strong className="text-foreground">Late Payment:</strong> Late payments may incur interest
                      charges at the rate of 2% per month or the maximum allowed by law.
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <div>
                      <strong className="text-foreground">Currency:</strong> All prices are quoted in UAE Dirhams (AED)
                      unless otherwise specified.
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* Warranties */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Shield className="text-accent" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Warranties and Guarantees</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We warrant that all services will be performed in a professional and workmanlike manner:
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Repairs are warranted for 90 days from completion date</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Replacement parts carry manufacturer's warranty where applicable</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Warranty does not cover damage from misuse or unauthorized modifications</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Calibration certificates are valid as per industry standards</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Liability */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Scale className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Limitation of Liability</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed mb-4">To the maximum extent permitted by law:</p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>
                      Our total liability shall not exceed the amount paid for the specific service giving rise to the
                      claim
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>We are not liable for indirect, consequential, or incidental damages</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>
                      We are not responsible for data loss or equipment failure due to pre-existing conditions
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <span>Clients are responsible for backing up data before service</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Cancellation */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <Ban className="text-accent" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Cancellation Policy</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Cancellations must be made in writing at least 24 hours before scheduled service</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Deposits are non-refundable once work has commenced</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>Cancellation fees may apply for late cancellations</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                    <span>We reserve the right to cancel services with full refund if unable to complete work</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Governing Law */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Scale className="text-primary" size={24} />
                </div>
                <h2 className="text-3xl font-bold text-foreground">Governing Law</h2>
              </div>

              <div className="bg-card border border-border rounded-xl p-6">
                <p className="text-muted-foreground leading-relaxed">
                  These Terms shall be governed by and construed in accordance with the laws of the United Arab
                  Emirates. Any disputes arising from these Terms shall be subject to the exclusive jurisdiction of the
                  courts of Dubai, UAE.
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="text-primary" size={24} />
                <h3 className="text-xl font-semibold text-foreground">Questions About These Terms?</h3>
              </div>
              <p className="text-foreground leading-relaxed mb-4">
                If you have any questions about these Terms and Conditions, please contact us:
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

            {/* Updates */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold text-foreground mb-3">Changes to Terms</h3>
              <p className="text-muted-foreground leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be effective immediately upon
                posting to our website. Your continued use of our services after changes constitutes acceptance of the
                modified Terms.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
