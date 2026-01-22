"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  MapPin,
  Briefcase,
  DollarSign,
  Filter,
  X,
  SlidersHorizontal,
  Clock,
  Building2,
  ArrowRight,
} from "lucide-react";
import { jobPostings, jobCategories, Job } from "@/data/jobData";
import { useRouter } from "next/navigation";

// Compact Job Card Component for List View
function CompactJobCard({ job }: { job: Job }) {
  const router = useRouter();

  return (
    <div
      onClick={() => router.push(`/jobs/${job.id}`)}
      className="group bg-white rounded-xl p-5 sm:p-6 border border-slate-200 hover:border-slate-300 transition-all duration-300 cursor-pointer hover:shadow-lg"
    >
      <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
        {/* Company Logo */}
        <div className="flex-shrink-0 mx-auto sm:mx-0">
          {job.companyLogo ? (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-slate-200 shadow-sm">
              <img
                src={job.companyLogo}
                alt={job.company}
                className="w-full h-full object-cover"
              />
            </div>
          ) : (
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center border border-slate-200">
              <Building2 className="h-8 w-8 sm:h-10 sm:w-10 text-slate-400" />
            </div>
          )}
        </div>

        {/* Job Info */}
        <div className="flex-grow min-w-0 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3">
            <div className="flex-grow min-w-0">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1 group-hover:text-slate-700 transition-colors line-clamp-1">
                {job.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 font-medium mb-2">
                {job.company}
              </p>
            </div>
            <div className="flex-shrink-0 mx-auto sm:mx-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold bg-slate-900 text-white shadow-sm">
                <DollarSign className="h-4 w-4" />
                {job.salary}
              </span>
            </div>
          </div>

          <p className="text-sm text-slate-600 mb-4 line-clamp-2">
            {job.description}
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 text-sm text-slate-600">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-slate-400" />
              {job.location}
            </span>
            <span className="flex items-center gap-1.5">
              <Briefcase className="h-4 w-4 text-slate-400" />
              {job.type}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-slate-400" />
              {job.posted}
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                job.type === "Full-Time"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : job.type === "Part-Time"
                    ? "bg-blue-50 text-blue-700 border border-blue-200"
                    : "bg-purple-50 text-purple-700 border border-purple-200"
              }`}
            >
              {job.type}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-50 text-orange-700 border border-orange-200">
              {job.experienceLevel}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
              {job.category}
            </span>
          </div>
        </div>

        {/* Arrow Icon */}
        <div className="hidden sm:flex items-center justify-center flex-shrink-0">
          <ArrowRight className="h-6 w-6 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-1 transition-all" />
        </div>
      </div>
    </div>
  );
}

export default function FindJobsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [displayedJobsCount, setDisplayedJobsCount] = useState(12);
  const [filterKey, setFilterKey] = useState(0); // Track filter changes
  const observerTarget = useRef<HTMLDivElement>(null);

  // Filter states
  const [selectedJobTypes, setSelectedJobTypes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedExperienceLevels, setSelectedExperienceLevels] = useState<
    string[]
  >([]);
  const [selectedWorkModes, setSelectedWorkModes] = useState<string[]>([]);
  const [salaryRange, setSalaryRange] = useState<[number, number]>([0, 200]);

  const jobTypes = ["Full-Time", "Part-Time", "Contract"];
  const experienceLevels = [
    "Entry Level",
    "Mid Level",
    "Senior Level",
    "Executive",
  ];
  const workModes = ["Remote", "Hybrid", "On-site"];

  const toggleFilter = (
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void,
  ) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((item) => item !== value));
    } else {
      setSelected([...selected, value]);
    }
    setDisplayedJobsCount(12); // Reset pagination
    setFilterKey((prev) => prev + 1); // Trigger filter change
  };

  const clearAllFilters = () => {
    setSelectedJobTypes([]);
    setSelectedCategories([]);
    setSelectedExperienceLevels([]);
    setSelectedWorkModes([]);
    setSalaryRange([0, 200]);
    setSearchQuery("");
    setLocationQuery("");
    setDisplayedJobsCount(12); // Reset pagination
    setFilterKey((prev) => prev + 1); // Trigger filter change
  };

  const extractMaxSalary = (salaryString: string): number => {
    const match = salaryString.match(/\$(\d+)k\s*-\s*\$(\d+)k/);
    return match ? parseInt(match[2]) : 0;
  };

  const getWorkMode = (location: string): string => {
    if (location.toLowerCase().includes("remote")) return "Remote";
    if (location.toLowerCase().includes("hybrid")) return "Hybrid";
    return "On-site";
  };

  const filteredJobs = useMemo(() => {
    return jobPostings.filter((job) => {
      const matchesSearch =
        searchQuery === "" ||
        job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        job.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesLocation =
        locationQuery === "" ||
        job.location.toLowerCase().includes(locationQuery.toLowerCase());

      const matchesJobType =
        selectedJobTypes.length === 0 || selectedJobTypes.includes(job.type);

      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(job.category);

      const matchesExperience =
        selectedExperienceLevels.length === 0 ||
        selectedExperienceLevels.includes(job.experienceLevel);

      const jobWorkMode = getWorkMode(job.location);
      const matchesWorkMode =
        selectedWorkModes.length === 0 ||
        selectedWorkModes.includes(jobWorkMode);

      const maxSalary = extractMaxSalary(job.salary);
      const matchesSalary =
        maxSalary >= salaryRange[0] && maxSalary <= salaryRange[1];

      return (
        matchesSearch &&
        matchesLocation &&
        matchesJobType &&
        matchesCategory &&
        matchesExperience &&
        matchesWorkMode &&
        matchesSalary
      );
    });
  }, [
    searchQuery,
    locationQuery,
    selectedJobTypes,
    selectedCategories,
    selectedExperienceLevels,
    selectedWorkModes,
    salaryRange,
  ]);

  const displayedJobs = filteredJobs.slice(0, displayedJobsCount);
  const activeFiltersCount =
    selectedJobTypes.length +
    selectedCategories.length +
    selectedExperienceLevels.length +
    selectedWorkModes.length;

  // Infinite scroll observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          displayedJobsCount < filteredJobs.length
        ) {
          setDisplayedJobsCount((prev) =>
            Math.min(prev + 12, filteredJobs.length),
          );
        }
      },
      { threshold: 0.1 },
    );

    if (observerTarget.current) {
      observer.observe(observerTarget.current);
    }

    return () => observer.disconnect();
  }, [displayedJobsCount, filteredJobs.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100">
      {/* Header Section */}
      <div className="bg-white/80 backdrop-blur-xl border-b border-slate-200/50 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Find Your Dream Job
            </h1>
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-slate-700">
                {filteredJobs.length} Jobs Available
              </span>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col sm:flex-row gap-3 mb-4 lg:mb-0">
            <div className="relative flex-grow group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
              <input
                type="text"
                placeholder="Job title, keywords, or company"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setDisplayedJobsCount(12);
                  setFilterKey((prev) => prev + 1);
                }}
                className="w-full pl-12 pr-4 py-3.5 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none text-sm sm:text-base bg-white transition-all"
              />
            </div>
            <div className="relative flex-grow sm:max-w-xs group">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
              <input
                type="text"
                placeholder="City, state, or remote"
                value={locationQuery}
                onChange={(e) => {
                  setLocationQuery(e.target.value);
                  setDisplayedJobsCount(12);
                  setFilterKey((prev) => prev + 1);
                }}
                className="w-full pl-12 pr-4 py-3.5 border-2 border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none text-sm sm:text-base bg-white transition-all"
              />
            </div>
          </div>

          {/* Mobile Filter Chips - Below Search */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
            <button
              className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl font-semibold hover:bg-slate-800 transition-all shadow-md flex-shrink-0"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              All Filters {activeFiltersCount > 0 && `(${activeFiltersCount})`}
            </button>

            {selectedJobTypes.length > 0 && (
              <div className="flex gap-2">
                {selectedJobTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() =>
                      toggleFilter(type, selectedJobTypes, setSelectedJobTypes)
                    }
                    className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-medium border border-emerald-200 flex-shrink-0"
                  >
                    {type}
                    <X className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}

            {selectedWorkModes.length > 0 && (
              <div className="flex gap-2">
                {selectedWorkModes.map((mode) => (
                  <button
                    key={mode}
                    onClick={() =>
                      toggleFilter(
                        mode,
                        selectedWorkModes,
                        setSelectedWorkModes,
                      )
                    }
                    className="flex items-center gap-1.5 px-3 py-2 bg-blue-50 text-blue-700 rounded-xl text-sm font-medium border border-blue-200 flex-shrink-0"
                  >
                    {mode}
                    <X className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}

            {selectedExperienceLevels.length > 0 && (
              <div className="flex gap-2">
                {selectedExperienceLevels.map((level) => (
                  <button
                    key={level}
                    onClick={() =>
                      toggleFilter(
                        level,
                        selectedExperienceLevels,
                        setSelectedExperienceLevels,
                      )
                    }
                    className="flex items-center gap-1.5 px-3 py-2 bg-orange-50 text-orange-700 rounded-xl text-sm font-medium border border-orange-200 flex-shrink-0"
                  >
                    {level}
                    <X className="h-3 w-3" />
                  </button>
                ))}
              </div>
            )}

            {activeFiltersCount > 0 && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-1.5 px-3 py-2 bg-slate-100 text-slate-700 rounded-xl text-sm font-medium hover:bg-slate-200 transition-colors flex-shrink-0"
              >
                Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-8xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8">
        <div className="flex gap-6">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="bg-white/80 backdrop-blur-xl rounded-2xl border border-slate-200/50 p-6 sticky top-32 shadow-lg overflow-hidden">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Filter className="h-5 w-5" />
                  Filters
                </h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="text-sm text-slate-600 hover:text-slate-900 font-semibold transition-colors"
                  >
                    Clear all
                  </button>
                )}
              </div>

              <div className="space-y-6 max-h-[calc(100vh-16rem)] overflow-y-auto custom-scrollbar">
                {/* Job Type Filter */}
                <div className="pb-6 border-b border-slate-200/50">
                  <h3 className="font-bold text-slate-900 mb-3 text-sm">
                    Job Type
                  </h3>
                  <div className="space-y-2.5">
                    {jobTypes.map((type) => (
                      <label
                        key={type}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedJobTypes.includes(type)}
                          onChange={() =>
                            toggleFilter(
                              type,
                              selectedJobTypes,
                              setSelectedJobTypes,
                            )
                          }
                          className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900 cursor-pointer"
                        />
                        <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium transition-colors">
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Work Mode Filter */}
                <div className="pb-6 border-b border-slate-200/50">
                  <h3 className="font-bold text-slate-900 mb-3 text-sm">
                    Work Mode
                  </h3>
                  <div className="space-y-2.5">
                    {workModes.map((mode) => (
                      <label
                        key={mode}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedWorkModes.includes(mode)}
                          onChange={() =>
                            toggleFilter(
                              mode,
                              selectedWorkModes,
                              setSelectedWorkModes,
                            )
                          }
                          className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900 cursor-pointer"
                        />
                        <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium transition-colors">
                          {mode}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Experience Level Filter */}
                <div className="pb-6 border-b border-slate-200/50">
                  <h3 className="font-bold text-slate-900 mb-3 text-sm">
                    Experience Level
                  </h3>
                  <div className="space-y-2.5">
                    {experienceLevels.map((level) => (
                      <label
                        key={level}
                        className="flex items-center gap-3 cursor-pointer group"
                      >
                        <input
                          type="checkbox"
                          checked={selectedExperienceLevels.includes(level)}
                          onChange={() =>
                            toggleFilter(
                              level,
                              selectedExperienceLevels,
                              setSelectedExperienceLevels,
                            )
                          }
                          className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900 cursor-pointer"
                        />
                        <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium transition-colors">
                          {level}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Category Filter */}
                <div className="pb-6 border-b border-slate-200/50">
                  <h3 className="font-bold text-slate-900 mb-3 text-sm">
                    Category
                  </h3>
                  <div className="space-y-2.5">
                    {jobCategories
                      .filter((cat) => cat !== "All")
                      .map((category) => (
                        <label
                          key={category}
                          className="flex items-center gap-3 cursor-pointer group"
                        >
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(category)}
                            onChange={() =>
                              toggleFilter(
                                category,
                                selectedCategories,
                                setSelectedCategories,
                              )
                            }
                            className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900 cursor-pointer"
                          />
                          <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium transition-colors">
                            {category}
                          </span>
                        </label>
                      ))}
                  </div>
                </div>

                {/* Salary Range Filter */}
                <div>
                  <h3 className="font-bold text-slate-900 mb-4 text-sm">
                    Salary Range
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-slate-900">
                        ${salaryRange[0]}k
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        ${salaryRange[1]}k+
                      </span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      step="10"
                      value={salaryRange[1]}
                      onChange={(e) => {
                        setSalaryRange([
                          salaryRange[0],
                          parseInt(e.target.value),
                        ]);
                        setDisplayedJobsCount(12);
                        setFilterKey((prev) => prev + 1);
                      }}
                      className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-slate-900"
                    />
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filters Overlay */}
          {showMobileFilters && (
            <div
              className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30 animate-fadeIn"
              onClick={() => setShowMobileFilters(false)}
            >
              <div
                className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-white shadow-2xl animate-slideInRight"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="sticky top-0 bg-white border-b border-slate-200 p-4 flex items-center justify-between">
                  <h2 className="text-lg font-bold text-slate-900">Filters</h2>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <X className="h-6 w-6 text-slate-600" />
                  </button>
                </div>

                <div className="p-4 overflow-y-auto h-[calc(100vh-8rem)] custom-scrollbar">
                  {activeFiltersCount > 0 && (
                    <button
                      onClick={clearAllFilters}
                      className="w-full mb-4 text-sm text-slate-600 hover:text-slate-900 font-semibold text-center py-3 border-2 border-slate-200 rounded-xl hover:border-slate-900 transition-all"
                    >
                      Clear all filters
                    </button>
                  )}

                  <div className="space-y-6">
                    {/* Mobile filters - same structure as desktop */}
                    <div className="pb-6 border-b border-slate-200">
                      <h3 className="font-bold text-slate-900 mb-3 text-sm">
                        Job Type
                      </h3>
                      <div className="space-y-2.5">
                        {jobTypes.map((type) => (
                          <label
                            key={type}
                            className="flex items-center gap-3 cursor-pointer group"
                          >
                            <input
                              type="checkbox"
                              checked={selectedJobTypes.includes(type)}
                              onChange={() =>
                                toggleFilter(
                                  type,
                                  selectedJobTypes,
                                  setSelectedJobTypes,
                                )
                              }
                              className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900"
                            />
                            <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium">
                              {type}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pb-6 border-b border-slate-200">
                      <h3 className="font-bold text-slate-900 mb-3 text-sm">
                        Work Mode
                      </h3>
                      <div className="space-y-2.5">
                        {workModes.map((mode) => (
                          <label
                            key={mode}
                            className="flex items-center gap-3 cursor-pointer group"
                          >
                            <input
                              type="checkbox"
                              checked={selectedWorkModes.includes(mode)}
                              onChange={() =>
                                toggleFilter(
                                  mode,
                                  selectedWorkModes,
                                  setSelectedWorkModes,
                                )
                              }
                              className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900"
                            />
                            <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium">
                              {mode}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pb-6 border-b border-slate-200">
                      <h3 className="font-bold text-slate-900 mb-3 text-sm">
                        Experience Level
                      </h3>
                      <div className="space-y-2.5">
                        {experienceLevels.map((level) => (
                          <label
                            key={level}
                            className="flex items-center gap-3 cursor-pointer group"
                          >
                            <input
                              type="checkbox"
                              checked={selectedExperienceLevels.includes(level)}
                              onChange={() =>
                                toggleFilter(
                                  level,
                                  selectedExperienceLevels,
                                  setSelectedExperienceLevels,
                                )
                              }
                              className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900"
                            />
                            <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium">
                              {level}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="pb-6 border-b border-slate-200">
                      <h3 className="font-bold text-slate-900 mb-3 text-sm">
                        Category
                      </h3>
                      <div className="space-y-2.5">
                        {jobCategories
                          .filter((cat) => cat !== "All")
                          .map((category) => (
                            <label
                              key={category}
                              className="flex items-center gap-3 cursor-pointer group"
                            >
                              <input
                                type="checkbox"
                                checked={selectedCategories.includes(category)}
                                onChange={() =>
                                  toggleFilter(
                                    category,
                                    selectedCategories,
                                    setSelectedCategories,
                                  )
                                }
                                className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-2 focus:ring-slate-900"
                              />
                              <span className="text-sm text-slate-700 group-hover:text-slate-900 font-medium">
                                {category}
                              </span>
                            </label>
                          ))}
                      </div>
                    </div>

                    <div className="pb-6">
                      <h3 className="font-bold text-slate-900 mb-4 text-sm">
                        Salary Range
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-900">
                            ${salaryRange[0]}k
                          </span>
                          <span className="text-sm font-semibold text-slate-900">
                            ${salaryRange[1]}k+
                          </span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="200"
                          step="10"
                          value={salaryRange[1]}
                          onChange={(e) => {
                            setSalaryRange([
                              salaryRange[0],
                              parseInt(e.target.value),
                            ]);
                            setDisplayedJobsCount(12);
                            setFilterKey((prev) => prev + 1);
                          }}
                          className="w-full h-2 bg-slate-200 rounded-full appearance-none cursor-pointer accent-slate-900"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="sticky bottom-0 bg-white border-t border-slate-200 p-4">
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="w-full py-3.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
                  >
                    Show {filteredJobs.length} Results
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Jobs List */}
          <main className="flex-grow min-w-0">
            {filteredJobs.length > 0 ? (
              <>
                <div className="space-y-4">
                  {displayedJobs.map((job) => (
                    <CompactJobCard key={job.id} job={job} />
                  ))}
                </div>

                {/* Loading indicator */}
                {displayedJobsCount < filteredJobs.length && (
                  <div
                    ref={observerTarget}
                    className="flex justify-center py-8"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-slate-900 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-slate-900 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-slate-900 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20 bg-white/50 backdrop-blur-xl rounded-2xl border border-slate-200/50">
                <Briefcase className="h-16 w-16 text-slate-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-slate-900 mb-2">
                  No jobs found
                </h3>
                <p className="text-slate-600 mb-6">
                  Try adjusting your filters or search criteria
                </p>
                <button
                  onClick={clearAllFilters}
                  className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      <style jsx>{`
  .custom-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .custom-scrollbar::-webkit-scrollbar {
    display: none;
  }

  /* Optional: very subtle thin scrollbar on hover (premium feel) */
  .custom-scrollbar:hover {
    scrollbar-width: thin;
  }

  .custom-scrollbar:hover::-webkit-scrollbar {
    width: 5px;
  }

  .custom-scrollbar:hover::-webkit-scrollbar-thumb {
    background: rgba(148, 163, 184, 0.5);
    border-radius: 10px;
  }

  /* Your existing animations */
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideInRight {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  }
  .animate-fadeIn {
    animation: fadeIn 0.2s ease-out;
  }
  .animate-slideInRight {
    animation: slideInRight 0.3s ease-out;
  }
`}</style>
    </div>
  );
}
