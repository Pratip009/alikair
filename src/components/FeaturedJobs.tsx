// src/components/FeaturedJobs.tsx
'use client'

import { Briefcase } from 'lucide-react'
import JobCard from '@/components/JobCard'
import { jobPostings } from '@/data/jobData'

export default function FeaturedJobs() {
  // Get only the first 6 jobs for featured section
  const featuredJobs = jobPostings.slice(0, 6)

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-slate-900 px-5 py-2 rounded-md mb-6">
            <Briefcase className="h-4 w-4 text-white" />
            <span className="text-white font-medium text-sm tracking-wide">FEATURED JOBS</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">
            Current Openings
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Explore exciting career opportunities with top companies across the United States
          </p>
        </div>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button 
            onClick={() => window.location.href = '/jobs'}
            className="bg-slate-900 text-white px-10 py-4 rounded-xl font-semibold hover:bg-slate-800 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            View All Jobs
          </button>
        </div>
      </div>
    </section>
  )
}