"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const services = [
  {
    icon: "🤖",
    title: "AI Employee 24/7",
    subtitle: "Telegram bot with knowledge base and AI",
    description: "\"Replaces 3 managers, never sleeps, and sells on its own\"",
    accent: "from-amber-500/20 to-yellow-600/20",
    borderAccent: "hover:border-amber-500/40",
    tag: "AI",
    details: [
      "Telegram bot accepts inquiries, responds using the knowledge base, and qualifies clients.",
      "Suitable for support, sales, consulting, and initial lead processing.",
      "Can integrate with CRM, Google Sheets, Supabase, and manager notifications.",
    ],
  },
  {
    icon: "✨",
    title: "Interactive Landing",
    subtitle: "Website with GSAP animations and 3D",
    description: "\"Your brand that's impossible to forget in 5 seconds\"",
    accent: "from-purple-500/20 to-violet-600/20",
    borderAccent: "hover:border-purple-500/40",
    tag: "WEB",
    details: [
      "Landing page with premium visuals, animations, responsive design, and lead forms.",
      "Perfect for service packaging, ad launches, and product presentations.",
      "Can integrate with Telegram, Supabase, analytics, and quick deploy on Vercel.",
    ],
  },
  {
    icon: "⚙️",
    title: "Web Powerhouse",
    subtitle: "Website + Payments + CRM",
    description: "\"Fully automated business in one window\"",
    accent: "from-emerald-500/20 to-green-600/20",
    borderAccent: "hover:border-emerald-500/40",
    tag: "FULL",
    details: [
      "Website, leads, database, payments, and basic CRM logic in one project.",
      "Suitable for services, online bookings, consulting, and small internal systems.",
      "Can add admin panel, lead statuses, roles, notifications, and integrations.",
    ],
  },
  {
    icon: "📝",
    title: "AI Content Factory",
    subtitle: "Auto-posting and generation system",
    description: "\"A year of content in 10 minutes of your time\"",
    accent: "from-cyan-500/20 to-blue-600/20",
    borderAccent: "hover:border-cyan-500/40",
    tag: "AI",
    details: [
      "Content generation system for Telegram, VK, Instagram, and other platforms.",
      "Helps quickly create posts, ideas, scripts, descriptions, and content plans.",
      "Can set up auto-publishing, approval workflows, and content storage.",
    ],
  },
  {
    icon: "🚀",
    title: "MVP Express",
    subtitle: "Mobile app in 7 days",
    description: "\"Fast launch of your idea on AppStore and Google Play\"",
    accent: "from-rose-500/20 to-pink-600/20",
    borderAccent: "hover:border-rose-500/40",
    tag: "APP",
    details: [
      "Quick assembly of the first product version to test the idea on real users.",
      "Suitable for startups, internal tools, applications, and services.",
      "Focus on launch, clear user scenario, and minimum feature set.",
    ],
  },
];

function ServiceCard({
  service,
  index,
  onDetails,
}: {
  service: (typeof services)[0];
  index: number;
  onDetails: (service: (typeof services)[0]) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const glow = glowRef.current;
    const icon = iconRef.current;
    const line = lineRef.current;
    if (!card || !glow || !icon || !line) return;

    const handleMouseEnter = () => {
      gsap.to(glow, {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(icon, {
        scale: 1.2,
        rotate: 5,
        duration: 0.4,
        ease: "back.out(1.7)",
      });
      gsap.to(line, {
        width: "100%",
        duration: 0.5,
        ease: "power3.out",
      });
      gsap.to(card, {
        y: -12,
        duration: 0.4,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(glow, {
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
      });
      gsap.to(icon, {
        scale: 1,
        rotate: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
      gsap.to(line, {
        width: "40px",
        duration: 0.3,
        ease: "power2.inOut",
      });
      gsap.to(card, {
        y: 0,
        duration: 0.3,
        ease: "power2.inOut",
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = (y - centerY) / 20;
      const rotateY = (centerX - x) / 20;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        duration: 0.2,
        ease: "power1.out",
      });

      gsap.to(glow, {
        x: x - rect.width / 2,
        y: y - rect.height / 2,
        duration: 0.2,
      });
    };

    const handleMouseLeaveReset = () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.4,
        ease: "power2.out",
      });
      handleMouseLeave();
    };

    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mouseleave", handleMouseLeaveReset);
    card.addEventListener("mousemove", handleMouseMove);

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeaveReset);
      card.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`relative group rounded-2xl border border-white/5 bg-[#111111] p-8 overflow-hidden cursor-pointer ${service.borderAccent} transition-colors duration-300`}
      style={{ perspective: "1000px" }}
    >
      {/* Glow effect */}
      <div
        ref={glowRef}
        className={`absolute w-[300px] h-[300px] rounded-full bg-gradient-to-r ${service.accent} blur-[80px] opacity-0 pointer-events-none`}
        style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Tag */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-mono tracking-[0.3em] text-[#c9a55c] bg-[#c9a55c]/10 px-3 py-1 rounded-full border border-[#c9a55c]/20">
            {service.tag}
          </span>
          <span className="text-xs text-gray-600 font-mono">
            0{index + 1}
          </span>
        </div>

        {/* Icon */}
        <div
          ref={iconRef}
          className="text-4xl mb-5 inline-block"
        >
          {service.icon}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-white mb-2 tracking-tight">
          {service.title}
        </h3>

        {/* Subtitle */}
        <p className="text-sm text-gray-400 mb-4 tracking-wide">
          {service.subtitle}
        </p>

        {/* Divider line */}
        <div
          ref={lineRef}
          className="h-[1px] bg-gradient-to-r from-[#c9a55c] to-transparent mb-4"
          style={{ width: "40px" }}
        />

        {/* Description */}
        <p className="text-sm text-gray-500 italic leading-relaxed">
          {service.description}
        </p>

        {/* Arrow */}
        <button
          type="button"
          onClick={() => onDetails(service)}
          className="mt-6 flex items-center gap-2 text-[#c9a55c] opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-0 group-hover:translate-x-2 transform"
        >
          <span className="text-xs font-mono tracking-wider">LEARN MORE</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/[0.02] to-transparent rounded-bl-3xl" />
    </div>
  );
}

export default function ServicesGrid() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const [selectedService, setSelectedService] = useState<(typeof services)[0] | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              ".service-card-wrapper",
              { opacity: 0, y: 60, scale: 0.95 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.8,
                stagger: 0.12,
                ease: "power3.out",
              }
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSelectService = (service: (typeof services)[0]) => {
    window.dispatchEvent(new CustomEvent("service-selected", { detail: service.title }));
    setSelectedService(null);
    document.getElementById("cta")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative py-32 px-6"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#c9a55c]/[0.02] rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <div ref={headingRef} className="text-center mb-20">
          <span className="text-xs font-mono tracking-[0.5em] text-[#c9a55c] uppercase block mb-4">
            What we do
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
            Our{" "}
            <span className="text-gradient">services</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto text-lg">
            Every solution is a product that delivers results.
            No templates. No compromises.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div key={i} className="service-card-wrapper opacity-0">
              <ServiceCard service={service} index={i} onDetails={setSelectedService} />
            </div>
          ))}
        </div>
      </div>

      {selectedService && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center px-6 bg-black/70 backdrop-blur-sm">
          <div className="relative max-w-2xl w-full rounded-2xl border border-white/10 bg-[#111111] p-8 shadow-[0_0_80px_rgba(0,0,0,0.6)]">
            <button
              type="button"
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 text-gray-500 hover:text-white transition-colors"
            >
              Close
            </button>
            <div className="text-5xl mb-6">{selectedService.icon}</div>
            <span className="text-xs font-mono tracking-[0.3em] text-[#c9a55c] uppercase">
              {selectedService.tag}
            </span>
            <h3 className="text-3xl md:text-4xl font-bold text-white mt-3 mb-3">
              {selectedService.title}
            </h3>
            <p className="text-gray-400 mb-6">{selectedService.subtitle}</p>
            <div className="space-y-4 mb-8">
              {selectedService.details.map((item) => (
                <div key={item} className="flex gap-3 text-gray-400 leading-relaxed">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a55c]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleSelectService(selectedService)}
              className="w-full md:w-auto px-8 py-4 bg-[#c9a55c] text-black font-bold text-sm tracking-[0.2em] uppercase rounded-xl hover:shadow-[0_0_40px_rgba(201,165,92,0.35)] transition-all duration-300"
            >
              Select Service
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
