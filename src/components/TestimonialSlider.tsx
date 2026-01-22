"use client";

import { useState, useEffect, useCallback, SetStateAction } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "Marketing Director",
    company: "Tech Innovations Inc",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80",
    rating: 5,
    text: "Alikair Staffing found us the perfect candidate within a week! Their understanding of our needs and industry expertise is unmatched. Highly recommend their services!",
  },
  {
    name: "Michael Chen",
    position: "HR Manager",
    company: "Global Solutions Corp",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    rating: 5,
    text: "Working with Alikair has been a game-changer for our recruitment process. They consistently deliver quality candidates who are a perfect fit for our company culture.",
  },
  {
    name: "Emily Rodriguez",
    position: "Operations Lead",
    company: "Summit Enterprises",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80",
    rating: 5,
    text: "The team at Alikair went above and beyond to understand our requirements. Their professionalism and dedication to finding the right talent is exceptional.",
  },
  {
    name: "David Thompson",
    position: "CEO",
    company: "NextGen Dynamics",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80",
    rating: 5,
    text: "Outstanding service from start to finish. Alikair Staffing has become our trusted partner for all staffing needs. They truly understand the value of matching the right people with the right roles.",
  },
];

export default function TestimonialSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  }, []);

  const goToSlide = useCallback((index: SetStateAction<number>) => {
    setCurrentIndex(index);
  }, []);

  useEffect(() => {
    if (!isHovered) {
      const timer = setInterval(handleNext, 5000);
      return () => clearInterval(timer);
    }
  }, [handleNext, isHovered]);

  const current = testimonials[currentIndex];

  return (
    <section className="py-20 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-slate-900 px-5 py-2 rounded-md mb-6">
            <span className="text-white font-medium text-sm tracking-wide">
              CLIENT TESTIMONIALS
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Trusted by hundreds of companies for exceptional staffing solutions
          </p>
        </div>

        {/* Main Testimonial Card */}
        <div
          className="relative max-w-4xl mx-auto mb-12"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="bg-white rounded-2xl p-8 md:p-12 border border-slate-200 shadow-lg">
            {/* Quote Icon */}
            <div className="w-12 h-12 bg-slate-900 rounded-lg flex items-center justify-center mb-6">
              <Quote className="h-6 w-6 text-white" fill="white" />
            </div>

            {/* Content */}
            <div className="relative">
              {/* Rating Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(current.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-5 w-5 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-xl md:text-2xl text-slate-700 leading-relaxed mb-8 font-normal">
                &quot;{current.text}&quot;
              </blockquote>

              {/* Author Section */}
              <div className="flex items-center gap-4">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-16 h-16 rounded-xl object-cover border-2 border-slate-200"
                />
                <div>
                  <h4 className="text-lg font-bold text-slate-900">
                    {current.name}
                  </h4>
                  <p className="text-slate-600 font-medium text-sm">
                    {current.position}
                  </p>
                  <p className="text-slate-500 text-sm">{current.company}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows - Hidden on mobile */}
          <button
            onClick={handlePrev}
            className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 w-12 h-12 bg-slate-900 rounded-full items-center justify-center hover:bg-slate-800 transition-all duration-300 shadow-lg"
          >
            <ChevronLeft className="h-6 w-6 text-white" strokeWidth={2} />
          </button>
          <button
            onClick={handleNext}
            className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-12 h-12 bg-slate-900 rounded-full items-center justify-center hover:bg-slate-800 transition-all duration-300 shadow-lg"
          >
            <ChevronRight className="h-6 w-6 text-white" strokeWidth={2} />
          </button>
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center gap-2 mb-16">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all duration-300 rounded-full ${
                index === currentIndex
                  ? "w-8 h-2 bg-slate-900"
                  : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
              }`}
            />
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-900 transition-all">
            <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
              500+
            </div>
            <div className="text-slate-600 text-sm font-medium">
              Happy Clients
            </div>
          </div>

          <div className="text-center p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-900 transition-all">
            <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
              10K+
            </div>
            <div className="text-slate-600 text-sm font-medium">Placements</div>
          </div>

          <div className="text-center p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-900 transition-all">
            <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
              98%
            </div>
            <div className="text-slate-600 text-sm font-medium">
              Success Rate
            </div>
          </div>

          <div className="text-center p-6 bg-white rounded-xl border border-slate-200 hover:border-slate-900 transition-all">
            <div className="text-4xl md:text-5xl font-bold text-slate-900 mb-2">
              4.9★
            </div>
            <div className="text-slate-600 text-sm font-medium">
              Client Rating
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
