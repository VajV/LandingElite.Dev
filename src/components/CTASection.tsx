"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { validateLead } from "@/lib/leadValidation";

export default function CTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({ name: "", contact: "", message: "", service: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");
  const [lastSubmitAt, setLastSubmitAt] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              ".cta-animate",
              { opacity: 0, y: 50 },
              { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out" }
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

  useEffect(() => {
    const handleServiceSelected = (event: Event) => {
      const service = (event as CustomEvent<string>).detail;
      setFormData((current) => ({ ...current, service }));
      setSubmitStatus("idle");
      setSubmitMessage("");
    };

    window.addEventListener("service-selected", handleServiceSelected);
    return () => window.removeEventListener("service-selected", handleServiceSelected);
  }, []);

  const handleSubmit = async () => {
    setSubmitStatus("idle");
    setSubmitMessage("");

    if (Date.now() - lastSubmitAt < 30_000) {
      setSubmitStatus("error");
      setSubmitMessage("Повторную заявку можно отправить через 30 секунд.");
      return;
    }

    const validationError = validateLead(formData);

    if (validationError) {
      setSubmitStatus("error");
      setSubmitMessage(validationError);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Не удалось отправить заявку.");
      }

      setFormData({ name: "", contact: "", message: "", service: "" });
      setLastSubmitAt(Date.now());
      setSubmitStatus("success");
      setSubmitMessage("Спасибо! Заявка отправлена. Я получил ваши данные и скоро свяжусь с вами.");
    } catch (error) {
      setSubmitStatus("error");
      setSubmitMessage(error instanceof Error ? error.message : "Не удалось отправить заявку.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="cta"
      ref={sectionRef}
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#c9a55c]/30 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#c9a55c]/[0.03] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="cta-animate opacity-0">
            <span className="text-xs font-mono tracking-[0.5em] text-[#c9a55c] uppercase block mb-4">
              Начнем сотрудничество
            </span>
          </div>
          <h2 className="cta-animate opacity-0 text-4xl md:text-6xl font-bold text-white tracking-tight mb-6">
            Готовы{" "}
            <span className="text-gradient">масштабировать</span>
            <br />
            ваш бизнес?
          </h2>
          <p className="cta-animate opacity-0 text-gray-500 max-w-xl mx-auto text-lg">
            Оставьте заявку — мы свяжемся в течение 30 минут и предложим решение,
            которое изменит ваш бизнес.
          </p>
        </div>

        {/* Form */}
        <div className="cta-animate opacity-0">
          <div className="relative rounded-2xl border border-white/5 bg-[#111111] p-8 md:p-12">
            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-[#c9a55c]/30 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-[#c9a55c]/30 rounded-br-2xl" />

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-xs font-mono tracking-[0.2em] text-gray-500 uppercase mb-3">
                  Имя
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Как к вам обращаться"
                  className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:border-[#c9a55c]/40 focus:outline-none focus:ring-1 focus:ring-[#c9a55c]/20 transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-xs font-mono tracking-[0.2em] text-gray-500 uppercase mb-3">
                  Контакт
                </label>
                <input
                  type="text"
                  value={formData.contact}
                  onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                  placeholder="Telegram / Email / Телефон"
                  className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:border-[#c9a55c]/40 focus:outline-none focus:ring-1 focus:ring-[#c9a55c]/20 transition-all duration-300"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs font-mono tracking-[0.2em] text-gray-500 uppercase mb-3">
                Услуга
              </label>
              <input
                type="text"
                value={formData.service || "Выберите услугу через блок выше или опишите в сообщении"}
                readOnly
                className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-5 py-4 text-gray-400 placeholder-gray-600 focus:outline-none transition-all duration-300"
              />
            </div>

            <div className="mb-8">
              <label className="block text-xs font-mono tracking-[0.2em] text-gray-500 uppercase mb-3">
                Сообщение
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Расскажите о вашем проекте..."
                rows={4}
                className="w-full bg-[#0a0a0a] border border-white/5 rounded-xl px-5 py-4 text-white placeholder-gray-600 focus:border-[#c9a55c]/40 focus:outline-none focus:ring-1 focus:ring-[#c9a55c]/20 transition-all duration-300 resize-none"
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="group relative w-full md:w-auto px-12 py-4 bg-[#c9a55c] text-black font-bold text-sm tracking-[0.2em] uppercase rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_50px_rgba(201,165,92,0.4)]"
            >
              <span className="relative z-10">
                {isSubmitting ? "Отправляем..." : "Отправить заявку"}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#e0c67a] to-[#c9a55c] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            {submitMessage && (
              <div
                className={`mt-5 rounded-xl border px-5 py-4 text-sm font-mono ${
                  submitStatus === "success"
                    ? "border-[#c9a55c]/30 bg-[#c9a55c]/10 text-[#c9a55c]"
                    : "border-red-400/20 bg-red-400/10 text-red-400"
                }`}
              >
                <p>{submitMessage}</p>
                {submitStatus === "success" && (
                  <p className="mt-2 text-xs text-gray-500">
                    Следующий шаг — я уточню детали проекта и предложу оптимальный формат работы.
                  </p>
                )}
              </div>
            )}

            <p className="mt-4 text-xs text-gray-600 font-mono">
              * Мы свяжемся с вами в течение 30 минут в рабочее время
            </p>
          </div>
        </div>

        {/* Trust badges */}
        <div className="cta-animate opacity-0 mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {[
            { value: "50+", label: "Проектов" },
            { value: "24/7", label: "Поддержка" },
            { value: "7 дней", label: "MVP срок" },
            { value: "100%", label: "Конфиденциально" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-[#c9a55c] mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-mono tracking-wider text-gray-600 uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
