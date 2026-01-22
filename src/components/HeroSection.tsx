"use client"

import { useState, useEffect } from 'react'
import { Search, MapPin, ChevronLeft, ChevronRight, Briefcase } from 'lucide-react'

const slides = [
  {
    title: "Find Your Dream Job",
    subtitle: "Discover thousands of job opportunities with all the information you need",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80"
  },
  {
    title: "Your Career Starts Here",
    subtitle: "Connect with top employers and take the next step in your career",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&q=80"
  },
  {
    title: "Build Your Future",
    subtitle: "Join thousands of professionals who found their perfect role",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1920&q=80"
  }
]

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  const currentTitle = slides[currentSlide].title

  // Typewriter effect
  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100

    if (!isDeleting && charIndex < currentTitle.length) {
      const timer = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      }, typingSpeed)
      return () => clearTimeout(timer)
    } else if (isDeleting && charIndex > 0) {
      const timer = setTimeout(() => {
        setDisplayText(currentTitle.substring(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      }, typingSpeed)
      return () => clearTimeout(timer)
    } else if (!isDeleting && charIndex === currentTitle.length) {
      const timer = setTimeout(() => setIsDeleting(true), 2000)
      return () => clearTimeout(timer)
    } else if (isDeleting && charIndex === 0) {
      const timer = setTimeout(() => {
        setIsDeleting(false)
        setCurrentSlide((prev) => (prev + 1) % slides.length)
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [charIndex, isDeleting, currentTitle])

  const nextSlide = () => {
    setCharIndex(0)
    setDisplayText('')
    setIsDeleting(false)
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCharIndex(0)
    setDisplayText('')
    setIsDeleting(false)
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCharIndex(0)
    setDisplayText('')
    setIsDeleting(false)
    setCurrentSlide(index)
  }

  return (
    <section className="relative h-[calc(100vh-80px)] min-h-[600px] overflow-hidden">
      
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/85 via-slate-900/50 to-transparent" />
        </div>
      ))}

      {/* Decorative Elements - Hidden on Mobile */}
      <div className="hidden md:block absolute top-10 right-10 w-32 h-32 border-4 border-white/20 rounded-full animate-spin-slow" />
      <div className="hidden md:block absolute bottom-20 left-10 w-24 h-24 border-4 border-white/10 rounded-full" />
      <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-white rounded-full animate-pulse" />
      <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
      <div className="absolute bottom-1/3 right-1/2 w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '700ms' }} />

      {/* Content */}
      <div className="relative h-full flex items-center z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-5 border border-white/20">
              <Briefcase className="h-4 w-4 text-white" />
              <span className="text-white text-sm font-medium">Your Career Partner</span>
            </div>

            {/* Typewriter Title */}
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-5 drop-shadow-lg">
              {displayText}
              <span className="animate-blink">|</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl drop-shadow-md">
              {slides[currentSlide].subtitle}
            </p>

            {/* Search Bar */}
            <div className="bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl p-2 mb-7">
              <div className="flex flex-col md:flex-row gap-2">
                <div className="flex-1 flex items-center px-4 py-3 bg-gray-50 rounded-lg group hover:bg-white transition-colors">
                  <Search className="h-5 w-5 text-gray-400 mr-3 group-hover:text-slate-900 transition-colors" />
                  <input
                    type="text"
                    placeholder="Job title, keywords..."
                    className="flex-1 bg-transparent text-gray-900 focus:outline-none placeholder:text-gray-500"
                  />
                </div>
                <div className="flex-1 flex items-center px-4 py-3 bg-gray-50 rounded-lg group hover:bg-white transition-colors">
                  <MapPin className="h-5 w-5 text-gray-400 mr-3 group-hover:text-slate-900 transition-colors" />
                  <input
                    type="text"
                    placeholder="City or remote"
                    className="flex-1 bg-transparent text-gray-900 focus:outline-none placeholder:text-gray-500"
                  />
                </div>
                <button className="bg-slate-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-slate-800 transition-all duration-300 hover:shadow-xl">
                  Search
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-7">
              <button className="group relative px-6 py-3 bg-white text-slate-900 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300 overflow-hidden shadow-lg hover:shadow-xl hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span className="hidden sm:inline">Hire in Atlanta</span>
                  <span className="sm:hidden">Hire</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </button>
              
              <button className="group relative px-6 py-3 bg-transparent text-white rounded-xl font-semibold border-2 border-white/50 hover:border-white transition-all duration-300 overflow-hidden backdrop-blur-sm hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  <Search className="h-4 w-4" />
                  <span className="hidden sm:inline">Find Jobs in Atlanta</span>
                  <span className="sm:hidden">Find Jobs</span>
                </span>
                <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              </button>
            </div>

            {/* Popular Tags */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-white/80 text-sm font-medium">Trending:</span>
              {['Remote Work', 'Tech Jobs', 'Marketing', 'Finance'].map((tag) => (
                <button
                  key={tag}
                  className="px-3 py-1.5 bg-white/10 backdrop-blur-sm text-white text-sm rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20"
                >
                  {tag}
                </button>
              ))}
            </div>

          </div>
        </div>
      </div>

      {/* Navigation - Hidden on Mobile */}
      <button
        onClick={prevSlide}
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-4 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20 group z-20 hover:scale-110 items-center justify-center"
      >
        <ChevronLeft className="h-6 w-6 text-white" strokeWidth={2.5} />
      </button>
      <button
        onClick={nextSlide}
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-4 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/20 group z-20 hover:scale-110 items-center justify-center"
      >
        <ChevronRight className="h-6 w-6 text-white" strokeWidth={2.5} />
      </button>

      {/* Dots - Enhanced on Mobile */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? 'w-10 h-2.5 bg-white shadow-lg'
                : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/75 hover:scale-125'
            }`}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-blink {
          animation: blink 1s infinite;
        }
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </section>
  )
}