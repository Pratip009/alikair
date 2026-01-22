"use client";

import { MapPin, Phone, Mail, Clock, FileText, Video } from "lucide-react";
import { FaFax } from "react-icons/fa";

export default function ContactInfoCard() {
  return (
    <div className="relative max-w-6xl mx-auto py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      {/* Title Section */}
      <div className="mb-16">
        <div className="inline-flex items-center gap-2 bg-slate-900 px-4 py-1.5 rounded-md mb-6">
          <span className="text-white font-medium text-sm tracking-wide">
            ATLANTA OFFICE
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3 tracking-tight">
          Alikair Staffing
        </h2>
        <p className="text-lg text-slate-600 max-w-2xl">
          Your Gateway to Professional Excellence
        </p>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Address Card */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-900 transition-all duration-200">
          <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
            <MapPin className="h-6 w-6 text-white" strokeWidth={2} />
          </div>
          <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wide">
            Address
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            2450 Business Center Drive,
            <br />
            Suite 200 Atlanta,
            <br />
            GA 30303
          </p>
        </div>

        {/* Phone Card */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-900 transition-all duration-200">
          <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
            <Phone className="h-6 w-6 text-white" strokeWidth={2} />
          </div>
          <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wide">
            Phone
          </h3>
          <a
            href="tel:4045551234"
            className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium"
          >
            (404) 555-1234
          </a>
        </div>

        {/* Fax Card */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-900 transition-all duration-200">
          <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
            <FaFax className="h-5 w-5 text-white" />
          </div>
          <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wide">
            Fax
          </h3>
          <p className="text-slate-600 text-sm font-medium">(404) 555-1235</p>
        </div>

        {/* Email Card */}
        <div className="bg-white p-6 rounded-lg border border-slate-200 hover:border-slate-900 transition-all duration-200">
          <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-4">
            <Mail className="h-6 w-6 text-white" strokeWidth={2} />
          </div>
          <h3 className="font-semibold text-slate-900 mb-3 text-sm uppercase tracking-wide">
            Email
          </h3>
          <a
            href="mailto:atlanta@Alikairstaffing.com"
            className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium break-all"
          >
            atlanta@Alikairstaffing.com
          </a>
        </div>
      </div>

      {/* Info Bar */}
      <div className="bg-slate-50 rounded-lg border border-slate-200 p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Business Hours */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center flex-shrink-0">
              <Clock className="h-6 w-6 text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 mb-1 text-sm uppercase tracking-wide">
                Business Hours
              </p>
              <p className="text-slate-600 text-sm">
                Monday - Friday
                <br />
                8:00 AM – 5:00 PM
              </p>
            </div>
          </div>

          {/* Applications */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center flex-shrink-0">
              <FileText className="h-6 w-6 text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 mb-1 text-sm uppercase tracking-wide">
                Applications
              </p>
              <button className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium inline-flex items-center gap-1">
                Completed Online
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Interviews */}
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center flex-shrink-0">
              <Video className="h-6 w-6 text-white" strokeWidth={2} />
            </div>
            <div>
              <p className="font-semibold text-slate-900 mb-1 text-sm uppercase tracking-wide">
                Interviews
              </p>
              <p className="text-slate-600 text-sm">
                Conducted via phone
                <br />
                or Zoom
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
