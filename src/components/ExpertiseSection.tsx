'use client'

import { useState } from 'react'
import { 
  Calculator, 
  Briefcase, 
  Headphones, 
  Settings, 
  DollarSign, 
  Users, 
  Monitor, 
  Stethoscope, 
  Key, 
  TrendingUp, 
  Handshake,
  Calendar,
  UserCheck,
  ArrowRight,
  Check
} from 'lucide-react'

const expertiseData = [
  { icon: Calculator, title: "Accounting" },
  { icon: Briefcase, title: "Administrative & Office" },
  { icon: Headphones, title: "Customer Service" },
  { icon: Settings, title: "Engineering" },
  { icon: DollarSign, title: "Finance & Financial" },
  { icon: Users, title: "Human Resources" },
  { icon: Monitor, title: "IT & Technical" },
  { icon: Stethoscope, title: "Medical & Clinical" },
  { icon: Key, title: "Mortgage Services" },
  { icon: TrendingUp, title: "Sales & Marketing" },
]

const staffingSolutions = [
  {
    icon: Handshake,
    title: "Professional Placement",
    features: ["Direct hire positions", "Executive search", "Specialized roles", "Long-term careers"]
  },
  {
    icon: Calendar,
    title: "Flexible Staffing",
    features: ["Temporary positions", "Temp-to-hire options", "Seasonal workforce", "Project-based"]
  },
  {
    icon: UserCheck,
    title: "Managed Services",
    features: ["On-site management", "Vendor management", "Payroll services", "Compliance support"]
  }
]

export default function ExpertiseSection() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section className="py-20 md:py-28 bg-slate-900 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="inline-flex items-center gap-2 bg-slate-800 px-5 py-2 rounded-md border border-slate-700">
              <span className="text-sm font-semibold text-slate-300 tracking-wide">WHAT WE DO</span>
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Our Areas of Expertise
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto">
            Comprehensive staffing solutions across multiple industries, connecting exceptional talent with outstanding opportunities.
          </p>
        </div>

        {/* Expertise Cards Grid */}
        <div className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {expertiseData.map((item, index) => {
              const Icon = item.icon
              return (
                <div
                  key={index}
                  className="group relative bg-slate-800 rounded-xl p-6 hover:bg-slate-700 transition-all duration-300 border border-slate-700 hover:border-slate-600 cursor-pointer"
                >
                  <div className="flex flex-col items-center text-center space-y-3">
                    <div className="w-14 h-14 bg-slate-700 group-hover:bg-slate-600 rounded-lg flex items-center justify-center transition-all duration-300">
                      <Icon className="h-7 w-7 text-slate-300" strokeWidth={2} />
                    </div>
                    <span className="font-semibold text-slate-300 text-sm leading-tight">
                      {item.title}
                    </span>
                  </div>
                </div>
              )
            })}
            
            
          </div>
        </div>

        {/* Staffing Solutions */}
        <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
          
          <div className="bg-slate-950 p-8 md:p-10 text-center border-b border-slate-700">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Staffing Solutions
            </h3>
            <p className="text-slate-400 text-lg">
              Flexible options tailored to your unique business needs
            </p>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-1 md:grid-cols-3 border-b border-slate-700">
            {staffingSolutions.map((solution, index) => {
              const Icon = solution.icon
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`relative flex items-center gap-4 p-6 md:p-8 transition-all duration-300 ${
                    activeTab === index
                      ? 'bg-slate-800'
                      : 'bg-slate-900 hover:bg-slate-850'
                  }`}
                >
                  {activeTab === index && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-white"></div>
                  )}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    activeTab === index
                      ? 'bg-slate-700'
                      : 'bg-slate-800'
                  }`}>
                    <Icon className={`h-6 w-6 ${activeTab === index ? 'text-white' : 'text-slate-400'}`} strokeWidth={2} />
                  </div>
                  <span className={`font-semibold text-left ${
                    activeTab === index ? 'text-white' : 'text-slate-400'
                  }`}>
                    {solution.title}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          <div className="p-8 md:p-10">
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {staffingSolutions[activeTab].features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-slate-700 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="h-4 w-4 text-white" strokeWidth={2.5} />
                  </div>
                  <p className="text-slate-300 font-medium">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <button className="w-full md:w-auto bg-white text-slate-900 px-8 py-4 rounded-xl font-semibold hover:bg-slate-100 transition-all duration-300 inline-flex items-center justify-center gap-2 group">
              Learn More About {staffingSolutions[activeTab].title}
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="inline-flex flex-col items-center gap-6">
            <p className="text-slate-400 text-lg">
              Ready to find the perfect staffing solution?
            </p>
            <button className="bg-white text-slate-900 px-10 py-4 rounded-xl font-semibold hover:bg-slate-100 transition-all duration-300">
              Get Started Today
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}