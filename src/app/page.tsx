'use client';

import React, { useState } from 'react';

export default function LandingPage() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      // 추후 백엔드 연동 시 활용 가능
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased overflow-x-hidden">
      {/* GNB (Navigation Bar) */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              FlowManage
            </span>
          </div>
          
          {/* 데스크톱 메뉴 */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <a href="#problem" className="hover:text-indigo-600 transition-colors">문제점</a>
            <a href="#features" className="hover:text-indigo-600 transition-colors">주요 기능</a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">사용 방법</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors font-semibold text-indigo-600">요금제</a>
          </nav>
          
          <div className="hidden md:block">
            <a
              href="#cta"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors shadow-sm"
            >
              무료 시작하기
            </a>
          </div>

          {/* 모바일 햄버거 버튼 */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:text-indigo-600 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* 모바일 드롭다운 메뉴 */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-slate-200 shadow-xl py-4 px-4 flex flex-col space-y-4 animate-in slide-in-from-top-2">
            <a href="#problem" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 hover:text-indigo-600 font-medium px-2 py-1">문제점</a>
            <a href="#features" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 hover:text-indigo-600 font-medium px-2 py-1">주요 기능</a>
            <a href="#how-it-works" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-600 hover:text-indigo-600 font-medium px-2 py-1">사용 방법</a>
            <a href="#pricing" onClick={() => setIsMobileMenuOpen(false)} className="text-indigo-600 font-semibold px-2 py-1">요금제</a>
            <div className="pt-2 border-t border-slate-100 mt-2">
              <a
                href="#cta"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex justify-center px-4 py-3 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                무료 시작하기
              </a>
            </div>
          </div>
        )}
      </header>

      {/* 1. 히어로 섹션 */}
      <section className="relative overflow-hidden py-12 md:py-20 lg:py-28 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 mb-6 border border-indigo-100">
            3~20인 팀 전용 운영 관리 도구
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-none mb-6">
            팀장이 직접 챙기던 업무 관리,<br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent block sm:inline mt-1 sm:mt-0">
              이제 자동으로 해결하세요
            </span>
          </h1>
          <p className="text-base sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed px-2">
            업무 확인, 리마인드, 누락 방지까지 매일 반복되는 체크 업무는 시스템에 맡기고, 
            팀장님은 가장 중요한 판단과 의사결정에만 집중하세요.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 px-4 sm:px-0">
            <a
              href="#cta"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-white bg-indigo-600 rounded-xl shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all text-center"
            >
              14일 무료 체험 시작하기
            </a>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-4 text-sm sm:text-base font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all text-center"
            >
              기능 더 알아보기
            </a>
          </div>
          <p className="mt-5 text-[11px] sm:text-xs text-slate-500 px-4">
            * 카드 등록 불필요 · 14일 무료 체험 이후 자동 결제되지 않습니다.
          </p>
        </div>
      </section>

      {/* 2. 문제 공감 섹션 */}
      <section id="problem" className="py-12 md:py-20 bg-slate-100/60 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4 px-2">
              팀장님의 하루, 혹시 이런 업무에 뺏기고 계시진 않나요?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base px-2">
              업무 진행 상황을 매번 직접 확인해야 팀이 굴러가는 상황이라면,<br className="hidden sm:inline" />
              현재 비효율적인 리소스를 사용하고 계실 확률이 높습니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* 문제점 1 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-rose-50 rounded-xl flex items-center justify-center mb-5 md:mb-6">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">
                수시로 물어보는 메신저 피로
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                &ldquo;OO님, 지난번에 요청한 기획안 작성 다 되었나요?&rdquo; 매번 메신저로 팀원별 진척도를 일일이 확인하느라 소중한 집중 시간이 분산됩니다.
              </p>
            </div>

            {/* 문제점 2 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-rose-50 rounded-xl flex items-center justify-center mb-5 md:mb-6">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">
                매번 직접 챙겨야 하는 기한 독촉
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                마감 기한이 다가올 때마다 악역을 자처하며 잔소리하듯 진행을 재촉해야만 하는 상황, 팀장님에게도 큰 심리적 부담감으로 다가옵니다.
              </p>
            </div>

            {/* 문제점 3 */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
              <div className="w-10 h-10 md:w-12 md:h-12 bg-rose-50 rounded-xl flex items-center justify-center mb-5 md:mb-6">
                <svg className="w-5 h-5 md:w-6 md:h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">
                바쁘게 돌아가다 생기는 누락
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                정신없이 일을 처리하다 보면 담당 팀원도, 관리하는 팀장도 기한을 놓쳐 막판에 급하게 업무 처리를 수습하는 악순환이 발생합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 핵심 기능 소개 섹션 */}
      <section id="features" className="py-12 md:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <span className="text-[10px] sm:text-xs font-semibold text-indigo-600 tracking-wider uppercase">CORE FEATURES</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-2 mb-3 md:mb-4 px-2">
              팀장이 개입하지 않아도 굴러가는 스마트 워크플로우
            </h2>
            <p className="text-slate-600 text-sm sm:text-base px-2">
              업무 관리의 불필요한 마찰을 줄이고 핵심 가치에 도달하도록 서포트합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* 기능 1 */}
            <div className="group relative bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-all hover:bg-white hover:shadow-xl hover:shadow-indigo-100/20">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-5 md:mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 md:mb-3">자동 리마인드 시스템</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                기한 설정과 협업 툴 연동을 통해 시스템이 마감 기한과 할 일을 당사자에게 주기적으로 조용히 인지시켜 줍니다.
              </p>
              <span className="text-[11px] sm:text-xs font-semibold text-indigo-600 inline-flex items-center">
                메신저 알림 연동
                <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </span>
            </div>

            {/* 기능 2 */}
            <div className="group relative bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-all hover:bg-white hover:shadow-xl hover:shadow-indigo-100/20">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-5 md:mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 md:mb-3">직관적인 실시간 대시보드</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                현재 누가 어떤 일을 진행 중인지, 보틀넥이 발생하는 구역은 어디인지 하나의 투명한 대시보드로 시각화하여 파악할 수 있습니다.
              </p>
              <span className="text-[11px] sm:text-xs font-semibold text-indigo-600 inline-flex items-center">
                워크플로우 트래킹
                <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </span>
            </div>

            {/* 기능 3 */}
            <div className="group relative bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-all hover:bg-white hover:shadow-xl hover:shadow-indigo-100/20">
              <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center mb-5 md:mb-6 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 md:mb-3">스마트 누락 감지 및 가드</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">
                일정 조율이나 등록된 주기에서 비정상적인 패턴을 감지하면 즉시 파악하여 시스템이 긴급 가이드를 전송해 실수를 차단합니다.
              </p>
              <span className="text-[11px] sm:text-xs font-semibold text-indigo-600 inline-flex items-center">
                누락 방지 에스컬레이션
                <svg className="w-3 h-3 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 사용 방법 섹션 */}
      <section id="how-it-works" className="py-12 md:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-4 px-2">
              가장 빈번한 3가지 장면, 이렇게 운영됩니다
            </h2>
            <p className="text-slate-600 text-sm sm:text-base px-2">
              주간 회의, 콘텐츠 발행, 월말 정산 등 다양한 협업 루틴에 유연하게 대응합니다.
            </p>
          </div>

          <div className="relative">
            {/* 연결선 (데스크톱 전용) */}
            <div className="hidden md:block absolute left-1/2 top-10 bottom-10 w-0.5 bg-indigo-200 transform -translate-x-1/2"></div>

            <div className="space-y-12 md:space-y-16 relative">
              {/* 단계 1 */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 relative bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none shadow-sm md:shadow-none border border-slate-200 md:border-none">
                <div className="flex-1 md:text-right w-full">
                  <div className="flex items-center justify-between md:block mb-2 md:mb-0">
                    <span className="text-[10px] md:text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 md:px-3 md:py-1 rounded-full">SCENARIO 1</span>
                    <div className="md:hidden w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0">1</div>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-0 md:mt-2 mb-2 md:mb-3">주간 회의 자료 취합 자동화</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    월요일 오전에 필요한 회의 자료를 매주 금요일 오후에 팀원별로 미리 취합할 수 있게 자동 연동합니다. 메신저로 리마인드가 전송되고, 작성 상태가 실시간 트래킹되어 따로 독촉할 필요가 없습니다.
                  </p>
                </div>
                <div className="hidden md:flex z-10 items-center justify-center w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-lg shadow-md shrink-0">
                  1
                </div>
                <div className="flex-1 w-full mt-2 md:mt-0">
                  <div className="bg-indigo-50/50 md:bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border-none md:border md:border-slate-200 md:shadow-sm text-sm text-slate-500">
                    <div className="flex items-center space-x-2 mb-2 text-indigo-600 font-medium">
                      <span>✓ 금주 준비 루틴 가동</span>
                    </div>
                    &ldquo;매주 금요일 오후 3시, 주간 회의 사전 체크리스트 입력이 자동으로 팀원 개인별 채널로 발송됩니다.&rdquo;
                  </div>
                </div>
              </div>

              {/* 단계 2 */}
              <div className="flex flex-col md:flex-row-reverse items-start md:items-center gap-4 md:gap-8 relative bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none shadow-sm md:shadow-none border border-slate-200 md:border-none">
                <div className="flex-1 md:text-left w-full">
                  <div className="flex items-center justify-between md:block mb-2 md:mb-0">
                    <span className="text-[10px] md:text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 md:px-3 md:py-1 rounded-full">SCENARIO 2</span>
                    <div className="md:hidden w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0">2</div>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-0 md:mt-2 mb-2 md:mb-3">콘텐츠 기획 및 정기 발행 추적</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    기사, 디자인 리소스, 혹은 마케팅 콘텐츠 검수 등의 지속적인 가이드와 원고 마감 일정을 조율합니다. 누락 감지 기능을 활용해 최종 검수자가 병목을 확인하고 즉각 대응 가능하도록 지원합니다.
                  </p>
                </div>
                <div className="hidden md:flex z-10 items-center justify-center w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-lg shadow-md shrink-0">
                  2
                </div>
                <div className="flex-1 w-full mt-2 md:mt-0">
                  <div className="bg-indigo-50/50 md:bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border-none md:border md:border-slate-200 md:shadow-sm text-sm text-slate-500">
                    <div className="flex items-center space-x-2 mb-2 text-indigo-600 font-medium">
                      <span>✓ 프로세스 다이렉트 추적</span>
                    </div>
                    &ldquo;콘텐츠 발행 단계(기획-초안-검수-배포)를 시각화하여 기한 오버가 예상되는 즉시 경고등을 밝혀줍니다.&rdquo;
                  </div>
                </div>
              </div>

              {/* 단계 3 */}
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 relative bg-white md:bg-transparent p-6 md:p-0 rounded-2xl md:rounded-none shadow-sm md:shadow-none border border-slate-200 md:border-none">
                <div className="flex-1 md:text-right w-full">
                  <div className="flex items-center justify-between md:block mb-2 md:mb-0">
                    <span className="text-[10px] md:text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 md:px-3 md:py-1 rounded-full">SCENARIO 3</span>
                    <div className="md:hidden w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shadow-md shrink-0">3</div>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-0 md:mt-2 mb-2 md:mb-3">매월 반복되는 영수증 및 월말 정산</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    가장 번거롭지만 필수적인 지출결의서 및 월말 운영 데이터 정산 자료 수집을 세팅합니다. 정해진 주기에 맞게 담당 실무자들에게 자동 노티스가 작동하며 리더는 누락 현황판만 확인하면 끝납니다.
                  </p>
                </div>
                <div className="hidden md:flex z-10 items-center justify-center w-12 h-12 rounded-full bg-indigo-600 text-white font-bold text-lg shadow-md shrink-0">
                  3
                </div>
                <div className="flex-1 w-full mt-2 md:mt-0">
                  <div className="bg-indigo-50/50 md:bg-white p-4 md:p-6 rounded-xl md:rounded-2xl border-none md:border md:border-slate-200 md:shadow-sm text-sm text-slate-500">
                    <div className="flex items-center space-x-2 mb-2 text-indigo-600 font-medium">
                      <span>✓ 월말 자동화 완료</span>
                    </div>
                    &ldquo;정산 제출 현황을 팀장이 조회할 필요 없이, 누락 명단이 취합되어 약속된 기한 마지막 날 관리자 페이지에 업데이트됩니다.&rdquo;
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 가격 안내 간이 섹션 */}
      <section id="pricing" className="py-12 md:py-20 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3 md:mb-4">합리적이고 유연한 요금 정책</h2>
            <p className="text-slate-600 text-sm sm:text-base">팀의 규모에 맞추어 유연하게 사용을 시작해 보세요.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-slate-800 text-lg">14일 무료 체험</h4>
                <p className="text-xs text-slate-500 mt-1">도입 전 검토 및 테스트</p>
                <div className="my-4">
                  <span className="text-2xl font-bold text-slate-900">₩0</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-2 mb-6">
                  <li>• 최대 5인 계정 연동</li>
                  <li>• 기본 리마인드 템플릿 제공</li>
                  <li>• 메신저 자동 연동 기본형</li>
                </ul>
              </div>
              <a href="#cta" className="w-full py-2.5 text-center text-xs font-semibold text-indigo-600 border border-indigo-200 rounded-lg bg-white hover:bg-indigo-50 transition-colors">체험 시작하기</a>
            </div>

            <div className="bg-indigo-600 text-white rounded-2xl p-6 shadow-lg shadow-indigo-600/10 flex flex-col justify-between transform md:-translate-y-2 relative border border-indigo-700">
              <span className="absolute top-0 right-6 transform -translate-y-1/2 bg-yellow-400 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-full">추천</span>
              <div>
                <h4 className="font-bold text-lg">Pro</h4>
                <p className="text-xs text-indigo-200 mt-1">소규모 기민한 팀 (3~10인)</p>
                <div className="my-4">
                  <span className="text-2xl font-bold">₩29,000</span> <span className="text-xs text-indigo-200">/ 월</span>
                </div>
                <ul className="text-xs text-indigo-100 space-y-2 mb-6">
                  <li>• 14일 무료 체험 제공</li>
                  <li>• 최대 10인 계정 연동</li>
                  <li>• 고도화된 누락 에스컬레이션</li>
                  <li>• 전용 업무 모니터링 대시보드</li>
                </ul>
              </div>
              <a href="#cta" className="w-full py-2.5 text-center text-xs font-semibold text-indigo-600 rounded-lg bg-white hover:bg-slate-50 transition-colors">지금 가입하기</a>
            </div>

            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-200 flex flex-col justify-between">
              <div>
                <h4 className="font-bold text-slate-800 text-lg">Team</h4>
                <p className="text-xs text-slate-500 mt-1">안정적 협업이 필요한 팀 (11~20인)</p>
                <div className="my-4">
                  <span className="text-2xl font-bold">₩59,000</span> <span className="text-xs text-slate-500">/ 월</span>
                </div>
                <ul className="text-xs text-slate-600 space-y-2 mb-6">
                  <li>• 14일 무료 체험 제공</li>
                  <li>• 최대 20인 계정 연동</li>
                  <li>• 모든 관리 기능 제한 없음</li>
                  <li>• 데이터 백업 및 리포트 주간 생성</li>
                </ul>
              </div>
              <a href="#cta" className="w-full py-2.5 text-center text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg bg-white hover:bg-slate-50 transition-colors">지금 가입하기</a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA 섹션 */}
      <section id="cta" className="py-16 md:py-24 bg-gradient-to-r from-indigo-700 to-violet-800 text-white relative overflow-hidden">
        {/* 장식용 배경 원 */}
        <div className="absolute top-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-indigo-500/10 rounded-full filter blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-violet-500/10 rounded-full filter blur-3xl translate-x-1/2 translate-y-1/2"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight mb-4 px-2">
            직접 확인하는 비효율적인 루틴을 멈추세요
          </h2>
          <p className="text-indigo-100 text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-8 md:mb-10 leading-relaxed px-2">
            업무 소통 효율과 생산성은 관리를 자동화하는 것에서 시작됩니다.<br className="hidden sm:inline" />
            무료 체험으로 변화를 직접 체감해 보세요.
          </p>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3 px-2">
              <input
                type="email"
                placeholder="이메일 주소를 입력해 주세요"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1 px-4 py-3.5 sm:py-4 rounded-xl text-slate-900 placeholder-slate-400 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-shadow text-sm"
              />
              <button
                type="submit"
                className="px-6 py-3.5 sm:py-4 bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold rounded-xl transition-colors shadow-lg shadow-yellow-400/20 text-sm whitespace-nowrap"
              >
                무료 체험 시작하기
              </button>
            </form>
          ) : (
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-5 md:p-6 rounded-xl max-w-md mx-auto mx-4 sm:mx-auto">
              <h3 className="text-base md:text-lg font-bold text-yellow-300 mb-1">✓ 신청이 정상적으로 완료되었습니다.</h3>
              <p className="text-[13px] md:text-sm text-indigo-100">입력하신 이메일({email})로 14일 무료 라이선스 가이드를 발송했습니다.</p>
            </div>
          )}

          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-6 text-[11px] sm:text-xs text-indigo-200">
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>신용카드 등록 불필요</span>
            </span>
            <span className="flex items-center space-x-1">
              <svg className="w-4 h-4 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>14일 간 모든 기능 개방</span>
            </span>
          </div>
        </div>
      </section>

      {/* 푸터 */}
      <footer className="bg-slate-900 text-slate-400 py-10 md:py-12 border-t border-slate-800">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">
          <div className="text-center md:text-left">
            <span className="text-base md:text-lg font-bold text-white">FlowManage</span>
            <p className="text-[11px] md:text-xs text-slate-500 mt-1">© 2026 FlowManage Inc. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center space-x-4 md:space-x-6 text-[11px] md:text-xs">
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">고객지원</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
