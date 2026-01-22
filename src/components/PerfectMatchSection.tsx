"use client";

import { Target } from "lucide-react";

export default function PerfectMatchSection() {
  return (
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-blue-50 to-transparent rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-purple-50 to-transparent rounded-full blur-3xl opacity-60"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-full mb-6 shadow-lg">
            <Target className="h-4 w-4 text-white" />
            <span className="text-white font-semibold text-sm tracking-wide">
              OUR PROMISE
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-8">
            The Perfect Match…
            <span className="block mt-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Guaranteed.
            </span>
          </h2>
        </div>

        {/* Content Paragraphs */}
        <div className="text-center max-w-4xl mx-auto">
          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed mb-6">
            Alikair Staffing has tenured recruiters in Texas and Arizona who
            work with qualified job seekers in Texas, Arizona, Indiana,
            Kentucky, Tennessee, North Carolina, South Carolina, Georgia, and
            Florida to help support both in-office and work from home positions
            for the best companies in the United States.
          </p>

          <p className="text-lg sm:text-xl text-slate-700 leading-relaxed mb-8">
            Alikair Staffing&apos;s team of experts are the industry leaders in
            consulting companies on in-office and work from home hiring
            strategies so whether you need a great job or highly qualified
            talent, contact Alikair Staffing&apos;s recruiters in Dallas, Fort
            Worth, Houston or recruiters in Phoenix, AZ today.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-4 rounded-xl font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
            Contact Our Recruiters
          </button>
          <button className="bg-white text-slate-900 px-10 py-4 rounded-xl font-semibold border-2 border-slate-900 hover:bg-slate-900 hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
