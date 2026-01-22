'use client'

import { MapPin, DollarSign, ArrowRight, Building2 } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

interface JobCardProps {
  id: number
  title: string
  company: string
  location: string
  type: 'Full-Time' | 'Part-Time' | 'Contract'
  salary: string
  posted: string
  description: string
  category: string
  companyLogo?: string
}

export default function JobCard({
  id,
  title,
  company,
  location,
  type,
  salary,
  posted,
  companyLogo
}: JobCardProps) {
  const router = useRouter()
  
  const handleApply = () => {
    router.push(`/jobs/${id}`)
  }

  return (
    <div 
      onClick={handleApply}
      className="group relative bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 border border-slate-200 transition-all duration-300 cursor-pointer flex flex-col h-full shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:shadow-[0_20px_60px_rgb(0,0,0,0.15)] hover:-translate-y-1"
    >
      {/* Header */}
      <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-5">
        {/* Company Logo */}
        {companyLogo ? (
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl overflow-hidden flex-shrink-0 bg-white shadow-[0_4px_12px_rgb(0,0,0,0.08)]">
            <Image
              width={100}
              height={100} 
              src={companyLogo} 
              alt={company}
              className="w-full h-full object-cover"
            />
          </div>
        ) : (
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-slate-50 flex items-center justify-center flex-shrink-0 shadow-[0_4px_12px_rgb(0,0,0,0.08)]">
            <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-slate-400" />
          </div>
        )}

        <div className="flex-grow min-w-0">
          <p className="text-base sm:text-lg font-bold text-slate-900 mb-1 line-clamp-1 group-hover:text-slate-700 transition-colors">
            {title}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mb-2">{company}</p>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-xs font-semibold shadow-sm ${
              type === 'Full-Time' 
                ? 'bg-emerald-50 text-emerald-700' 
                : type === 'Part-Time'
                ? 'bg-blue-50 text-blue-700'
                : 'bg-purple-50 text-purple-700'
            }`}>
              {type}
            </span>
            <span className="text-xs text-slate-500">{posted}</span>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-2 sm:space-y-2.5 mb-4 sm:mb-5 flex-grow">
        <div className="flex items-center gap-2 text-slate-600">
          <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm truncate">{location}</span>
        </div>
        <div className="flex items-center gap-2">
          <DollarSign className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-slate-400 flex-shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-slate-900">{salary}</span>
        </div>
      </div>

      {/* Footer Button */}
      <div className="pt-3 sm:pt-4 border-t border-slate-100 mt-auto">
        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-slate-700 transition-colors">
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </div>
  )
}