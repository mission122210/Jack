"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function LicensePage() {
  const [activeView, setActiveView] = useState("document")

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
              <span>Officially Licensed</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Commercial License</h1>
            <p className="text-xl text-muted-foreground">Authorized by the Department of Economy and Tourism, Dubai</p>
          </div>
        </div>
      </section>

      {/* License Document */}
      <section className="py-12">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white text-black rounded-xl shadow-2xl overflow-hidden">
              {/* Document Header */}
              <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-8 text-center">
                <h2 className="text-3xl font-bold mb-2">رخصة تجارية</h2>
                <h2 className="text-3xl font-bold mb-4">Commercial License</h2>
                <p className="text-sm">Issued By invest.dubai.ae</p>
              </div>

              {/* License Details Section */}
              <div className="p-8 space-y-8">
                {/* Title */}
                <div className="text-center border-b-2 border-gray-300 pb-6">
                  <h3 className="text-2xl font-bold mb-2">License Details / تفاصيل الرخصة</h3>
                </div>

                {/* Company Name */}
                <div className="grid grid-cols-2 gap-4 border-b border-gray-200 pb-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">اسم الشركة</p>
                    <p className="font-semibold" dir="rtl">
                      شركة مرزة لصيانة المعدات والأجهزة الطبية والمعملية واصلاحها شركة الشخص الواحد ذ.م.م
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Company Name</p>
                    <p className="font-semibold">RAZA MEDIC MEDICAL & LABORATORY EQUIPMENT REPAIRING CO. L.L.C</p>
                  </div>
                </div>

                {/* Business Name */}
                <div className="grid grid-cols-2 gap-4 border-b border-gray-200 pb-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">الاسم التجاري</p>
                    <p className="font-semibold" dir="rtl">
                      شركة مرزة لصيانة المعدات والأجهزة الطبية والمعملية واصلاحها شركة الشخص الواحد ذ.م.م
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Business Name</p>
                    <p className="font-semibold">RAZA MEDIC MEDICAL & LABORATORY EQUIPMENT REPAIRING CO. L.L.C</p>
                  </div>
                </div>

                {/* Legal Type */}
                <div className="grid grid-cols-2 gap-4 border-b border-gray-200 pb-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">الشكل القانوني</p>
                    <p className="font-semibold" dir="rtl">
                      شركة ذات مسؤولية محدودة - الشخص الواحد (ذ.م.م.)
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Legal Type</p>
                    <p className="font-semibold">Limited Liability Company - Single Owner (LLC - SO)</p>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-8">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600 mb-1">تاريخ الإصدار</p>
                      <p className="font-bold text-lg">18/11/2024</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Issue Date</p>
                      <p className="font-bold text-lg">18/11/2024</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600 mb-1">تاريخ الانتهاء</p>
                      <p className="font-bold text-lg">17/11/2025</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Expiry Date</p>
                      <p className="font-bold text-lg">17/11/2025</p>
                    </div>
                  </div>
                </div>

                {/* License Numbers */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 p-6 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Main License No.</p>
                    <p className="font-bold text-blue-900">1440394</p>
                    <p className="text-xs text-gray-600 mt-1" dir="rtl">
                      رقم الرخصة الأم
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Register No.</p>
                    <p className="font-bold text-blue-900">1229240</p>
                    <p className="text-xs text-gray-600 mt-1" dir="rtl">
                      رقم السجل التجاري
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">DCCI No.</p>
                    <p className="font-bold text-blue-900">576391</p>
                    <p className="text-xs text-gray-600 mt-1" dir="rtl">
                      عضوية الغرفة
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Parcel ID</p>
                    <p className="font-bold text-blue-900">1170678</p>
                    <p className="text-xs text-gray-600 mt-1" dir="rtl">
                      رقم القطعة
                    </p>
                  </div>
                </div>

                {/* License Activities */}
                <div className="border-t-2 border-gray-300 pt-6">
                  <h4 className="text-xl font-bold mb-4 text-center">License Activities / أنشطة الرخصة التجارية</h4>
                  <div className="bg-blue-50 p-6 rounded-lg text-center">
                    <p className="font-bold text-lg mb-2">Medical & Laboratory Equipment Repairing</p>
                    <p className="font-semibold" dir="rtl">
                      صيانة المعدات والأجهزة الطبية والمعملية واصلاحها
                    </p>
                  </div>
                </div>

                {/* License Members */}
                <div className="border-t-2 border-gray-300 pt-6">
                  <h4 className="text-xl font-bold mb-4 text-center">License Members / أطراف الرخصة</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-gray-300">
                      <thead className="bg-gray-100">
                        <tr>
                          <th className="border border-gray-300 p-3 text-sm">ID No. / رقم الشخص</th>
                          <th className="border border-gray-300 p-3 text-sm">Name / الاسم</th>
                          <th className="border border-gray-300 p-3 text-sm">Nationality / الجنسية</th>
                          <th className="border border-gray-300 p-3 text-sm">Role / الصفة</th>
                          <th className="border border-gray-300 p-3 text-sm">Share / الحصص</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-gray-300 p-3 text-center">1725756</td>
                          <td className="border border-gray-300 p-3">
                            <p className="font-semibold">MUHAMMAD SULAMAN NAZIR AHMED</p>
                            <p className="text-sm" dir="rtl">
                              محمد سليمان نذير احمد
                            </p>
                          </td>
                          <td className="border border-gray-300 p-3 text-center">
                            <p>Pakistan</p>
                            <p className="text-sm" dir="rtl">
                              باكستان
                            </p>
                          </td>
                          <td className="border border-gray-300 p-3 text-center">
                            <p>Shares owner</p>
                            <p className="text-sm" dir="rtl">
                              مالك أسهم
                            </p>
                          </td>
                          <td className="border border-gray-300 p-3 text-center font-bold">100%</td>
                        </tr>
                        <tr>
                          <td className="border border-gray-300 p-3 text-center">1725756</td>
                          <td className="border border-gray-300 p-3">
                            <p className="font-semibold">MUHAMMAD SULAMAN NAZIR AHMED</p>
                            <p className="text-sm" dir="rtl">
                              محمد سليمان نذير احمد
                            </p>
                          </td>
                          <td className="border border-gray-300 p-3 text-center">
                            <p>Pakistan</p>
                            <p className="text-sm" dir="rtl">
                              باكستان
                            </p>
                          </td>
                          <td className="border border-gray-300 p-3 text-center">
                            <p>Manager</p>
                            <p className="text-sm" dir="rtl">
                              مدير
                            </p>
                          </td>
                          <td className="border border-gray-300 p-3 text-center">-</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded text-sm">
                    <p className="mb-2">
                      Beneficiary Owner consent of this license has been signed on 13/11/2024. For more information or
                      to know the Beneficiary Owner, please visit any DET service center or IID website.
                    </p>
                    <p dir="rtl">
                      تم التوقيع بموافقة المالك المستفيد لهذه الرخصة بتاريخ 13/11/2024. للمزيد من المعلومات أو لمعرفة
                      المالك المستفيد الحقيقي، يرجى زيارة مراكز الخدمة التابعة لدائرة الاقتصاد والسياحة أو الموقع
                      الإلكتروني لمنصة استثمر في دبي
                    </p>
                  </div>
                </div>

                {/* Address */}
                <div className="border-t-2 border-gray-300 pt-6">
                  <h4 className="text-xl font-bold mb-4 text-center">Address / العنوان</h4>
                  <div className="grid md:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">P.O. Box / صندوق بريد</p>
                      <p className="font-semibold mb-3">117678</p>

                      <p className="text-sm text-gray-600 mb-1">Phone / تليفون</p>
                      <p className="font-semibold mb-3">+971-526400757</p>

                      <p className="text-sm text-gray-600 mb-1">Mobile No / هاتف متحرك</p>
                      <p className="font-semibold mb-3">+971-526400757</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Email / البريد الإلكتروني</p>
                      <p className="font-semibold mb-3">Alirazabutt789@gmail.com</p>

                      <p className="text-sm text-gray-600 mb-1">Office</p>
                      <p className="font-semibold">Office 103-62, Owned by MOHAMED ABDULAZIZ MOHAMED BIN FARES</p>
                      <p className="font-semibold">Al Murar, Deira</p>
                    </div>
                  </div>
                </div>

                {/* Receipt */}
                <div className="border-t-2 border-gray-300 pt-6">
                  <h4 className="text-xl font-bold mb-4 text-center">Receipt / الإيصال</h4>
                  <div className="grid md:grid-cols-2 gap-6 bg-green-50 p-6 rounded-lg">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Receipt No / رقم الإيصال</p>
                      <p className="font-bold text-lg mb-3">16154638</p>

                      <p className="text-sm text-gray-600 mb-1">Receipt Date / تاريخ الإيصال</p>
                      <p className="font-bold text-lg mb-3">18/11/2024</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Procedure / نوع الإجراء</p>
                      <p className="font-semibold mb-3">Issue License / إصدار رخصة جديدة</p>

                      <p className="text-sm text-gray-600 mb-1">Payment Mode / كيفية الدفع</p>
                      <p className="font-semibold">eGovernment Online Payment</p>
                      <p className="text-sm" dir="rtl">
                        الدفع الإلكتروني عن طريق الحكومة الإلكترونية
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <p className="text-sm text-gray-600 mb-1">Amount in Words / القيمة بالكلمات</p>
                    <p className="font-bold text-lg">Ten thousand three hundred seventy Dirhams and zero fils</p>
                    <p className="font-semibold" dir="rtl">
                      عشرة آلاف وثلاثة مائة وسبعون درهم وصفر فلس
                    </p>
                  </div>
                </div>
              </div>

              {/* Document Footer */}
              <div className="bg-gradient-to-r from-blue-900 to-blue-700 text-white p-6 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Shield size={24} />
                  <p className="font-bold">License No. / رقم الرخصة: 1440394</p>
                </div>
                <p className="text-sm mb-2">
                  Approved electronic document issued without signature by the Department of Economy and Tourism.
                </p>
                <p className="text-xs" dir="rtl">
                  هذه الوثيقة إلكترونية صادرة من قبل دائرة الاقتصاد والسياحة في دبي ولا تحتاج إلى توقيع.
                </p>
              </div>
            </div>
            {/* </CHANGE> */}

            {/* CTA Section */}
            <div className="mt-12 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">Verified & Authentic License</h3>
              <p className="text-muted-foreground mb-6">
                This license is issued and verified by the Department of Economy and Tourism, Dubai
              </p>
              <Button onClick={handleWhatsAppClick} size="lg" className="bg-primary hover:bg-primary/90">
                Contact Us on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
