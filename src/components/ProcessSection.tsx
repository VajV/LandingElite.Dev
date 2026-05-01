"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const steps = [
  {
    number: "01",
    title: "Analytics",
    description: "We break down your task, study the market and competitors. We create a clear brief.",
    duration: "1-2 days",
  },
  {
    number: "02",
    title: "Design",
    description: "We create a unique visual language. Prototypes, animations, 3D concepts.",
    duration: "2-3 days",
  },
  {
    number: "03",
    title: "Development",
    description: "We write clean code. Iterations, tests, optimization. Zero technical debt.",
    duration: "3-14 days",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deployment, monitoring, support. Your product works and delivers results.",
    duration: "1 day",
  },
];

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              ".process-step",
              { opacity: 0, x: -40 },
              { opacity: 1, x: 0, duration: 0.7, stagger: 0.2, ease: "power3.out" }
            );
            gsap.fromTo(
              ".process-line",
              { scaleY: 0 },
              { scaleY: 1, duration: 1.5, ease: "power3.out", delay: 0.3 }
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono tracking-[0.5em] text-[#c9a55c] uppercase block mb-4">
            Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            How we <span className="text-gradient">work</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[27px] md:left-1/2 md:-translate-x-[0.5px] top-0 bottom-0 w-[1px] bg-white/5">
            <div className="process-line absolute inset-0 bg-gradient-to-b from-[#c9a55c]/50 to-transparent origin-top" />
          </div>

          <div className="space-y-16">
            {steps.map((step, i) => (
              <div
                key={i}
                className={`process-step opacity-0 relative flex items-start gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} pl-16 md:pl-0`}>
                  <span className="text-xs font-mono tracking-[0.3em] text-[#c9a55c]">
                    {step.duration}
                  </span>
                  <h3 className="text-2xl font-bold text-white mt-2 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-[22px] h-[22px] rounded-full border-2 border-[#c9a55c]/30 bg-[#0a0a0a] flex items-center justify-center z-10">
                  <div className="w-2 h-2 rounded-full bg-[#c9a55c]" />
                </div>

                {/* Number */}
                <div className={`flex-1 hidden md:flex ${i % 2 === 0 ? "justify-start pl-12" : "justify-end pr-12"} items-center`}>
                  <span className="text-6xl font-black text-white/[0.03]">
                    {step.number}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
