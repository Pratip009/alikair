"use client";

import {
  MapPin,
  DollarSign,
  Clock,
  Calendar,
  Building2,
  ArrowLeft,
  Briefcase,
  CheckCircle,
  Share2,
  Users,
  TrendingUp,
  Award,
  Tag,
} from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { jobPostings, Job } from "@/data/jobData";
import { useMemo } from "react";
import JobCard from "./JobCard";
import Image from "next/image";

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const jobId = parseInt(params.id as string);

  const job = useMemo(() => {
    return jobPostings.find((j) => j.id === jobId) || null;
  }, [jobId]);

  const relatedJobs = useMemo(() => {
    if (!job) return [];
    return jobPostings
      .filter((j) => j.category === job.category && j.id !== job.id)
      .slice(0, 3);
  }, [job]);

  const handleBack = () => {
    router.back();
  };

  const handleApply = () => {
    console.log("Applying for job:", job?.id);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job?.title,
        text: `Check out this job: ${job?.title} at ${job?.company}`,
        url: window.location.href,
      });
    }
  };

  if (!job) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center">
          <Briefcase className="h-12 w-12 sm:h-16 sm:w-16 text-slate-300 mx-auto mb-4" />
          <h4 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
            Job Not Found
          </h4>
          <p className="text-sm sm:text-base text-slate-600 mb-6 px-4">
            The job you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-slate-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-all text-sm sm:text-base"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navigation Bar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-xs sm:text-sm font-medium">Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-8xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Main Content Column */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            {/* Job Header Card */}
            <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200 shadow-sm">
              <div className="p-4 sm:p-6 lg:p-8">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-6">
                  {/* Company Logo */}
                  {job.companyLogo ? (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border border-slate-200 mx-auto sm:mx-0">
                      <Image
                        width={100}
                        height={100}
                        src={job.companyLogo}
                        alt={job.company}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0 border border-slate-200 mx-auto sm:mx-0">
                      <Building2 className="h-8 w-8 sm:h-10 sm:w-10 text-slate-400" />
                    </div>
                  )}

                  <div className="flex-grow text-center sm:text-left">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-slate-900 mb-2">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 text-xs sm:text-sm text-slate-600 mb-4">
                      <span className="font-medium">{job.company}</span>
                      <span className="hidden sm:inline">•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        {job.location}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        {job.posted}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-2">
                      <span
                        className={`inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium ${
                          job.type === "Full-Time"
                            ? "bg-emerald-50 text-emerald-700"
                            : job.type === "Part-Time"
                              ? "bg-blue-50 text-blue-700"
                              : "bg-purple-50 text-purple-700"
                        }`}
                      >
                        {job.type}
                      </span>
                      <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        {job.category}
                      </span>
                      <span className="inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700">
                        {job.experienceLevel}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-slate-200">
                  <button
                    onClick={handleApply}
                    className="bg-slate-900 text-white px-5 py-2.5 sm:py-2 rounded-md text-sm font-semibold hover:bg-slate-800 transition-all shadow-sm flex items-center justify-center"
                  >
                    Apply now
                  </button>
                  <button
                    onClick={handleShare}
                    className="px-5 py-2.5 sm:py-2 rounded-md border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                  >
                    <Share2 className="h-4 w-4" />
                    Share
                  </button>
                </div>

                {/* Job Stats */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 pt-6 mt-6 border-t border-slate-200 text-xs sm:text-sm">
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-600">
                    <Users className="h-4 w-4" />
                    <span>50+ applicants</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-2 text-slate-600">
                    <TrendingUp className="h-4 w-4" />
                    <span>Be among the first 25</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Job Description Card */}
            <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-sm">
              <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 sm:mb-4">
                About the job
              </h4>
              <div className="prose prose-slate max-w-none">
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed mb-6">
                  {job.description}
                </p>
              </div>
            </div>

            {/* Skills Required Card */}
            {job.skillsRequired && job.skillsRequired.length > 0 && (
              <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-sm">
                <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 sm:mb-4">
                  Skills Required
                </h4>
                <div className="flex flex-wrap gap-2">
                  {job.skillsRequired.map((skill: string, index: number) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200"
                    >
                      <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Responsibilities Card */}
            {job.responsibilities && job.responsibilities.length > 0 && (
              <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-sm">
                <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 sm:mb-4">
                  Responsibilities
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {job.responsibilities.map((item: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <span className="text-slate-400 mt-1 flex-shrink-0">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Requirements Card */}
            {job.requirements && job.requirements.length > 0 && (
              <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-sm">
                <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 sm:mb-4">
                  Qualifications
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {job.requirements.map((item: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <span className="text-slate-400 mt-1 flex-shrink-0">
                        •
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Benefits Card */}
            {job.benefits && job.benefits.length > 0 && (
              <div className="bg-white rounded-lg sm:rounded-xl border border-slate-200 p-4 sm:p-6 lg:p-8 shadow-sm">
                <h4 className="text-base sm:text-lg font-semibold text-slate-900 mb-3 sm:mb-4">
                  Benefits
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {job.benefits.map((item: string, index: number) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 sm:gap-3 text-sm sm:text-base text-slate-700"
                    >
                      <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar Column */}
          <div className="space-y-3 sm:space-y-4 lg:sticky lg:top-24 lg:self-start">
            {/* Quick Apply Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-8 shadow-2xl">
              <h3 className="text-white font-semibold text-base sm:text-lg mb-4 sm:mb-6">
                Job Overview
              </h3>

              <div className="space-y-4 sm:space-y-5 mb-6 sm:mb-8">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-1">Salary Range</p>
                    <p className="font-semibold text-white text-sm sm:text-base">
                      {job.salary}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <Briefcase className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-1">
                      Employment Type
                    </p>
                    <p className="font-semibold text-white text-sm sm:text-base">
                      {job.type}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <Award className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-1">
                      Experience Level
                    </p>
                    <p className="font-semibold text-white text-sm sm:text-base">
                      {job.experienceLevel}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-1">Industry</p>
                    <p className="font-semibold text-white text-sm sm:text-base">
                      {job.category}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs mb-1">Deadline</p>
                    <p className="font-semibold text-white text-sm sm:text-base">
                      {job.expiryDate}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 sm:space-y-3 pt-5 sm:pt-6 border-t border-white/10">
                <button
                  onClick={handleApply}
                  className="w-full bg-white text-slate-900 px-6 py-2.5 sm:py-3 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-all shadow-lg"
                >
                  Apply now
                </button>

                <button className="w-full text-white px-6 py-2.5 sm:py-3 rounded-lg text-sm font-semibold hover:bg-white/5 transition-all border border-white/20">
                  Save for later
                </button>
              </div>
            </div>

            {/* Company Info Card */}
            <div className="bg-white rounded-xl sm:rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-lg">
              <h3 className="font-semibold text-slate-900 mb-3 sm:mb-4 text-sm">
                About the company
              </h3>
              <div className="flex gap-3 sm:gap-4 items-start">
                {job.companyLogo ? (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border border-slate-200 flex-shrink-0 shadow-sm">
                    <Image
                      width={100}
                      height={100}
                      src={job.companyLogo}
                      alt={job.company}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 flex-shrink-0">
                    <Building2 className="h-6 w-6 sm:h-7 sm:w-7 text-slate-400" />
                  </div>
                )}
                <div>
                  <p className="font-semibold text-slate-900 mb-1 text-sm sm:text-base">
                    {job.company}
                  </p>
                  <button className="text-xs sm:text-sm text-blue-600 hover:text-blue-700 font-medium">
                    View profile →
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats Card */}
            <div className="bg-blue-50 rounded-xl sm:rounded-2xl border border-blue-100 p-5 sm:p-6">
              <div className="flex items-center gap-2 mb-2 sm:mb-3">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-blue-900">
                  Fast-growing opportunity
                </p>
              </div>
              <p className="text-xs sm:text-sm text-blue-700">
                This position has received high interest. Apply now to increase
                your chances!
              </p>
            </div>
          </div>
        </div>

        {/* Related Jobs Section */}
        {relatedJobs.length > 0 && (
          <div className="mt-8 sm:mt-10 lg:mt-12">
            <h4 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-4 sm:mb-6 px-1">
              People also viewed
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {relatedJobs.map((relatedJob) => (
                <JobCard key={relatedJob.id} {...relatedJob} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
