"use client";

import React, { useState, useEffect } from "react";

export default function Home() {
  // Navigation scroll effect state
  const [scrolled, setScrolled] = useState(false);
  // Mobile menu toggle state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Form input states
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    privacyAccepted: false,
  });

  // Validation & Submission States
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success">("idle");
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
    privacyAccepted?: string;
  }>({});

  // Monitor scroll for nav blur effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Form Input Change Handler
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Dynamic error clearing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  // Form Validation Handler
  const validateForm = () => {
    const newErrors: typeof errors = {};
    if (!formData.name.trim()) {
      newErrors.name = "성함을 입력해 주세요.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "성함은 최소 2글자 이상 입력해 주세요.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "이메일 주소를 입력해 주세요.";
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "올바른 이메일 형식이 아닙니다 (예: name@company.com).";
    }

    if (!formData.message.trim()) {
      newErrors.message = "문의 내용을 입력해 주세요.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "구체적인 상담을 위해 최소 10자 이상 적어주세요.";
    }

    if (!formData.privacyAccepted) {
      newErrors.privacyAccepted = "개인정보 수집 및 이용 동의가 필요합니다.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Form Submit Handler
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setFormStatus("loading");

    // Simulate premium API call loading sequence
    setTimeout(() => {
      setFormStatus("success");
      window.scrollTo({ top: 150, behavior: "smooth" });
    }, 1500);
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-surface/80 dark:bg-on-surface/80 backdrop-blur-md border-b border-outline-variant/10 ambient-shadow"
            : "bg-transparent"
        }`}
      >
        <div className="flex justify-between items-center max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop h-20">
          {/* Logo */}
          <div className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed tracking-tight select-none">
            CorporateModern
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-10">
            <a
              className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
              href="#services"
            >
              서비스
            </a>
            <a
              className="font-label-md text-label-md text-primary dark:text-primary-fixed border-b-2 border-primary pb-1"
              href="#process"
            >
              프로세스
            </a>
            <a
              className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
              href="#contact"
            >
              문의하기
            </a>
            <a
              className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
              href="#faq"
            >
              질문
            </a>
          </div>

          {/* Nav Right CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <button className="bg-primary text-on-primary dark:bg-primary-fixed dark:text-on-primary-fixed px-6 py-2.5 rounded-lg font-label-md text-label-md font-medium hover:opacity-90 transition-opacity active:scale-95 duration-150">
              시작하기
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            className="md:hidden flex items-center p-2 text-primary dark:text-primary-fixed focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className="material-symbols-outlined text-3xl">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-surface dark:bg-on-surface border-b border-outline-variant/20 px-margin-mobile py-6 flex flex-col gap-5 ambient-shadow animate-fade-in">
            <a
              className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary py-2"
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
            >
              서비스
            </a>
            <a
              className="font-label-md text-label-md text-primary dark:text-primary-fixed font-bold py-2 border-l-2 border-primary pl-3"
              href="#process"
              onClick={() => setMobileMenuOpen(false)}
            >
              프로세스
            </a>
            <a
              className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary py-2"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
            >
              문의하기
            </a>
            <a
              className="font-label-md text-label-md text-on-surface-variant dark:text-surface-variant hover:text-primary py-2"
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
            >
              질문
            </a>
            <button className="bg-primary text-on-primary w-full py-3 rounded-lg font-label-md text-label-md font-medium hover:opacity-90 transition-opacity mt-2">
              시작하기
            </button>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop flex-grow bg-background text-on-surface select-text">
        <div className="max-w-container-max mx-auto">
          {/* Hero Header Section */}
          <div className="text-center mb-16 animate-fade-in animate-slide-in-up">
            <h1 className="font-headline-lg text-headline-lg text-primary mb-4 tracking-tight md:text-headline-lg text-headline-lg-mobile">
              성공을 위한 첫 걸음
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
              비즈니스 솔루션에 대해 궁금한 점이 있으신가요? <br className="hidden sm:inline" />
              전문 상담팀이 최적의 답변을 준비하여 신속하게 연락드리겠습니다.
            </p>
          </div>

          {/* Interactive Form Panel */}
          <div className="flex justify-center animate-fade-in animate-slide-in-up" style={{ animationDelay: "150ms" }}>
            <div className="w-full md:w-[700px] bg-surface-container-lowest rounded-xl border border-surface-container/50 p-6 md:p-14 ambient-shadow transition-all duration-300 hover:shadow-xl relative overflow-hidden">
              
              {formStatus !== "success" ? (
                <form className="flex flex-col gap-6" onSubmit={handleSubmit} noValidate>
                  
                  {/* Name Input */}
                  <div className="flex flex-col gap-2 relative">
                    <label
                      className="font-label-md text-label-md text-on-surface font-semibold flex justify-between"
                      htmlFor="name"
                    >
                      성함
                      {errors.name && (
                        <span className="text-error font-normal text-xs animate-fade-in">{errors.name}</span>
                      )}
                    </label>
                    <input
                      className={`w-full px-4 py-3 bg-white border rounded-lg outline-none transition-all placeholder:text-outline-variant/60 font-body-md text-body-md ${
                        errors.name
                          ? "border-error focus:ring-2 focus:ring-error focus:border-error"
                          : "border-outline-variant hover:border-outline focus:ring-2 focus:ring-primary-container focus:border-primary"
                      }`}
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="성함을 입력해 주세요"
                      type="text"
                      disabled={formStatus === "loading"}
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col gap-2">
                    <label
                      className="font-label-md text-label-md text-on-surface font-semibold flex justify-between"
                      htmlFor="email"
                    >
                      이메일
                      {errors.email && (
                        <span className="text-error font-normal text-xs animate-fade-in">{errors.email}</span>
                      )}
                    </label>
                    <input
                      className={`w-full px-4 py-3 bg-white border rounded-lg outline-none transition-all placeholder:text-outline-variant/60 font-body-md text-body-md ${
                        errors.email
                          ? "border-error focus:ring-2 focus:ring-error focus:border-error"
                          : "border-outline-variant hover:border-outline focus:ring-2 focus:ring-primary-container focus:border-primary"
                      }`}
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="example@company.com"
                      type="email"
                      disabled={formStatus === "loading"}
                    />
                  </div>

                  {/* Message Input */}
                  <div className="flex flex-col gap-2">
                    <label
                      className="font-label-md text-label-md text-on-surface font-semibold flex justify-between"
                      htmlFor="message"
                    >
                      문의 내용
                      {errors.message && (
                        <span className="text-error font-normal text-xs animate-fade-in">{errors.message}</span>
                      )}
                    </label>
                    <textarea
                      className={`w-full px-4 py-3 bg-white border rounded-lg outline-none transition-all placeholder:text-outline-variant/60 font-body-md text-body-md min-h-[180px] resize-none ${
                        errors.message
                          ? "border-error focus:ring-2 focus:ring-error focus:border-error"
                          : "border-outline-variant hover:border-outline focus:ring-2 focus:ring-primary-container focus:border-primary"
                      }`}
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="문의하실 내용을 상세히 적어주시면 더 정확한 상담이 가능합니다."
                      disabled={formStatus === "loading"}
                    />
                  </div>

                  {/* Privacy Agreement Checkbox */}
                  <div className="flex flex-col gap-1 mt-2">
                    <div className="flex items-start gap-3">
                      <input
                        className={`mt-1 w-4 h-4 text-primary focus:ring-primary-container rounded cursor-pointer ${
                          errors.privacyAccepted ? "border-error" : "border-outline-variant"
                        }`}
                        id="privacy"
                        name="privacyAccepted"
                        checked={formData.privacyAccepted}
                        onChange={handleChange}
                        type="checkbox"
                        disabled={formStatus === "loading"}
                      />
                      <label
                        className="font-label-sm text-label-sm text-on-surface-variant cursor-pointer select-none"
                        htmlFor="privacy"
                      >
                        개인정보 수집 및 이용에 동의합니다. (필수)
                      </label>
                    </div>
                    {errors.privacyAccepted && (
                      <span className="text-error text-xs ml-7 animate-fade-in">
                        {errors.privacyAccepted}
                      </span>
                    )}
                  </div>

                  {/* Submit Trigger */}
                  <button
                    className="group relative flex items-center justify-center w-full bg-primary text-on-primary dark:bg-primary-fixed dark:text-on-primary-fixed py-4.5 rounded-lg font-headline-sm text-headline-sm hover:opacity-90 active:scale-[0.99] transition-all mt-4 overflow-hidden shadow-md disabled:opacity-75 disabled:cursor-not-allowed duration-150"
                    type="submit"
                    disabled={formStatus === "loading"}
                  >
                    {formStatus === "loading" ? (
                      <span className="material-symbols-outlined animate-spin text-2xl">
                        progress_activity
                      </span>
                    ) : (
                      <>
                        <span className="relative z-10 font-bold tracking-wide">문의주세요</span>
                        <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Animated Success Screen */
                <div className="flex flex-col items-center justify-center text-center py-12 animate-fade-in animate-zoom-in">
                  <div className="w-20 h-20 rounded-full bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center mb-6 shadow-sm border border-emerald-100 dark:border-emerald-900/30">
                    <span
                      className="material-symbols-outlined text-emerald-600 dark:text-emerald-400 text-5xl"
                      style={{ fontVariationSettings: "'wght' 600" }}
                    >
                      check_circle
                    </span>
                  </div>
                  <h3 className="font-headline-md text-headline-md text-primary dark:text-primary-fixed mb-2 font-bold tracking-tight">
                    접수가 완료되었습니다
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed max-w-sm">
                    담당자가 빠른 시일 내에 내용을 확인한 후 기재해 주신 이메일(
                    <span className="font-semibold text-primary dark:text-primary-fixed select-all">{formData.email}</span>
                    )로 친절히 답변드리겠습니다.
                  </p>
                  <button
                    className="mt-8 text-primary dark:text-primary-fixed font-label-md text-label-md font-semibold underline underline-offset-4 hover:opacity-70 transition-opacity active:scale-95 duration-150"
                    onClick={() => {
                      setFormData({
                        name: "",
                        email: "",
                        message: "",
                        privacyAccepted: false,
                      });
                      setFormStatus("idle");
                    }}
                  >
                    다른 문의 작성하기
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Trust Badges / Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter mt-section-gap animate-fade-in animate-slide-in-up" style={{ animationDelay: "300ms" }}>
            {/* Hour Panel */}
            <div className="p-8 rounded-xl border border-outline-variant/30 hover:border-outline-variant/80 bg-surface-container-lowest hover:bg-white text-center flex flex-col items-center shadow-sm hover:shadow-md transition-all duration-300 group">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">
                schedule
              </span>
              <h4 className="font-label-md text-label-md font-bold text-primary dark:text-primary-fixed mb-1.5">상담 시간</h4>
              <p className="font-label-sm text-label-sm text-on-surface-variant">평일 09:00 - 18:00 (KST)</p>
            </div>

            {/* Email Panel */}
            <div className="p-8 rounded-xl border border-outline-variant/30 hover:border-outline-variant/80 bg-surface-container-lowest hover:bg-white text-center flex flex-col items-center shadow-sm hover:shadow-md transition-all duration-300 group">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">
                mail
              </span>
              <h4 className="font-label-md text-label-md font-bold text-primary dark:text-primary-fixed mb-1.5">직접 이메일</h4>
              <p className="font-label-sm text-label-sm text-on-surface-variant hover:text-primary cursor-pointer select-all">
                support@corporatemodern.com
              </p>
            </div>

            {/* Address Panel */}
            <div className="p-8 rounded-xl border border-outline-variant/30 hover:border-outline-variant/80 bg-surface-container-lowest hover:bg-white text-center flex flex-col items-center shadow-sm hover:shadow-md transition-all duration-300 group">
              <span className="material-symbols-outlined text-primary dark:text-primary-fixed mb-4 text-4xl group-hover:scale-110 transition-transform duration-300">
                location_on
              </span>
              <h4 className="font-label-md text-label-md font-bold text-primary dark:text-primary-fixed mb-1.5">본사 위치</h4>
              <p className="font-label-sm text-label-sm text-on-surface-variant">서울특별시 강남구 테헤란로</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Area */}
      <footer className="bg-surface-container-low dark:bg-on-surface border-t border-outline-variant dark:border-outline/40">
        <div className="flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto px-margin-desktop py-12 gap-gutter">
          <div className="flex flex-col gap-4 items-center md:items-start text-center md:text-left">
            <div className="font-headline-sm text-headline-sm font-bold text-primary dark:text-primary-fixed tracking-tight">
              CorporateModern
            </div>
            <p className="font-label-sm text-label-sm text-on-surface-variant dark:text-surface-variant/80 leading-normal">
              © 2024 CorporateModern. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
            <a
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-surface-variant/80 hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
              href="#privacy-policy"
            >
              Privacy Policy
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-surface-variant/80 hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
              href="#terms"
            >
              Terms of Service
            </a>
            <a
              className="font-label-sm text-label-sm text-on-surface-variant dark:text-surface-variant/80 hover:text-primary dark:hover:text-primary-fixed-dim transition-colors"
              href="#cookies"
            >
              Cookie Settings
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
