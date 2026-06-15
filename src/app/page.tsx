"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import NetworkShader from "@/components/NetworkShader";

type Region = "Americas" | "Europe" | "Asia Pacific";

interface HubCity {
  city: string;
  status: string;
  cohort: string;
  deadline: string;
}

export default function Home() {
  const [activeRegion, setActiveRegion] = useState<Region>("Americas");

  // Intersection Observer for Scroll Animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    }, observerOptions);

    const elements = document.querySelectorAll(".reveal-on-scroll");
    elements.forEach((el) => observer.observe(el));

    // Magnetic Button Effect
    const buttons = document.querySelectorAll(".magnetic-button");
    const handleMouseMove = (e: MouseEvent, btn: HTMLElement) => {
      const position = btn.getBoundingClientRect();
      const x = e.clientX - position.left - position.width / 2;
      const y = e.clientY - position.top - position.height / 2;
      btn.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px) scale(1.02)`;
    };
    const handleMouseLeave = (btn: HTMLElement) => {
      btn.style.transform = "";
    };

    buttons.forEach((button) => {
      const btnEl = button as HTMLElement;
      btnEl.addEventListener("mousemove", (e) => handleMouseMove(e, btnEl));
      btnEl.addEventListener("mouseleave", () => handleMouseLeave(btnEl));
    });

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      buttons.forEach((button) => {
        const btnEl = button as HTMLElement;
        btnEl.removeEventListener("mousemove", (e) => handleMouseMove(e, btnEl));
        btnEl.removeEventListener("mouseleave", () => handleMouseLeave(btnEl));
      });
    };
  }, []);

  const tickerItems = [
    "ATLANTA", "$500M+ DEPLOYED", "LONDON", "50+ PORTFOLIO COS", "SINGAPORE", "1000+ FOUNDER NET",
    "NEW YORK", "COMMERCE TECH SPECIALISTS", "BERLIN", "UPFRONT PRE-SEED", "PARIS", "OMNICHANNEL PORTAL",
    "SEOUL", "DAY ZERO PARTNERS", "SYDNEY", "GLOBAL INVESTMENT COMMITTEE", "BANGALORE", "COMMERCE LABS"
  ];

  const regionsData: Record<Region, HubCity[]> = {
    Americas: [
      { city: "Atlanta", status: "Applications Open", cohort: "SRV-US9 (Fall 2026)", deadline: "July 31, 2026" },
      { city: "New York", status: "Applications Open", cohort: "SRV-US10 (Fall 2026)", deadline: "August 15, 2026" },
      { city: "Austin", status: "Applications Open", cohort: "SRV-US3 (Spring 2027)", deadline: "October 10, 2026" },
    ],
    Europe: [
      { city: "London", status: "Applications Open", cohort: "SRV-UK5 (Winter 2026)", deadline: "August 30, 2026" },
      { city: "Berlin", status: "Applications Open", cohort: "SRV-EU4 (Fall 2026)", deadline: "July 15, 2026" },
      { city: "Paris", status: "Applications Open", cohort: "SRV-EU2 (Spring 2027)", deadline: "September 30, 2026" },
    ],
    "Asia Pacific": [
      { city: "Singapore", status: "Applications Open", cohort: "SRV-SG7 (Winter 2026)", deadline: "August 20, 2026" },
      { city: "Bangalore", status: "Applications Open", cohort: "SRV-IN3 (Fall 2026)", deadline: "July 20, 2026" },
      { city: "Seoul", status: "Applications Open", cohort: "SRV-KR2 (Spring 2027)", deadline: "September 15, 2026" },
      { city: "Sydney", status: "Applications Open", cohort: "SRV-AU4 (Fall 2026)", deadline: "July 31, 2026" },
    ],
  };

  return (
    <main className="min-h-screen bg-background text-on-background">
      {/* 1. Hero Section (Hook) */}
      <section className="relative min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0 hero-shader-container max-w-[50%] ml-[50%]">
          {/* Background Video */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-35 z-0"
          >
            <source
              src="https://video.wixstatic.com/video/a24c3d_ef848f406f7d4deab464da9e22242cdd/1080p/mp4/file.mp4"
              type="video/mp4"
            />
          </video>
          {/* Blended WebGL Network Shader overlay */}
          {/* <div className="absolute inset-0 opacity-80 mix-blend-screen z-10">
            <NetworkShader />
          </div> */}
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-6 md:px-20 grid grid-cols-12 gap-gutter w-full">
          <div className="col-span-12 lg:col-span-9 xl:col-span-8">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-6 animate-pulse">
              SILICON ROAD VENTURES
            </span>
            <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-8 leading-[1.05] tracking-tight">
              <span className="reveal-text">
                <span>Where commerce founders</span>
              </span>
              <br />
              <span className="reveal-text" style={{ animationDelay: "0.2s" }}>
                <span>go further, faster.</span>
              </span>
            </h1>
            <p className="reveal-on-scroll font-body-lg text-body-lg mb-12 text-on-surface-variant max-w-2xl">
              We partner with exceptional operators at inception—before they have a product, co-founder, or first customer. Get upfront capital, dedicated team matching, and global retail distribution.
            </p>
            <div className="reveal-on-scroll flex flex-wrap gap-6 items-center">
              <Link href="/portfolio">
                <button className="magnetic-button bg-secondary text-on-secondary px-10 py-5 font-button text-button uppercase tracking-widest border border-secondary hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300">
                  Apply Now
                </button>
              </Link>
              <Link href="/team">
                <button className="magnetic-button border border-primary text-primary px-10 py-5 font-button text-button uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  Explore Cohorts
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-secondary text-4xl">south</span>
        </div>
      </section>

      {/* 2. Active Locations Ticker (Ticker Row) */}
      <section className="bg-primary text-on-primary py-8 border-y border-outline-variant/10 overflow-hidden relative z-10 select-none">
        <div className="w-full overflow-hidden">
          <div className="animate-marquee flex gap-16 items-center">
            {tickerItems.concat(tickerItems).map((item, idx) => (
              <span
                key={idx}
                className={`font-label-caps text-label-caps tracking-widest whitespace-nowrap text-[13px] flex items-center gap-4 ${idx % 2 === 0 ? "text-secondary" : "text-on-primary"
                  }`}
              >
                <span>{item}</span>
                <span className="w-1.5 h-1.5 bg-outline opacity-40"></span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The Value Proposition ("Why Silicon Road") */}
      <section className="py-section-gap max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
        <div className="grid grid-cols-12 gap-gutter mb-16">
          <div className="col-span-12 lg:col-span-5">
            <span className="font-label-caps text-label-caps text-secondary block mb-4">THE PLATFORM</span>
            <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold leading-tight">
              Day zero conviction for builders.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-7 flex items-end">
            <p className="font-body-lg text-body-lg text-on-surface-variant">
              Silicon Road Ventures is more than seed funding. We provide a customized system built specifically to help commerce-tech leaders scale from initial brainstorming to multi-national distribution.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1 */}
          <div className="border border-outline-variant p-10 hover:border-secondary transition-all duration-300 flex flex-col justify-between h-full bg-surface-container-lowest">
            <div>
              <span className="font-display-xl text-headline-lg text-secondary block mb-8">01</span>
              <h3 className="font-headline-md text-headline-md mb-4 font-bold">Co-Founder matching</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                We bring together complementary talent. Engineers pair with domain expert commercial operators to build highly resilient foundations.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-outline-variant/30 flex items-center justify-between text-primary hover:text-secondary transition-colors cursor-pointer">
              <span className="font-button text-button uppercase tracking-wider">How we match</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </div>
          </div>

          {/* Column 2 */}
          <div className="border border-outline-variant p-10 hover:border-secondary transition-all duration-300 flex flex-col justify-between h-full bg-surface-container-lowest">
            <div>
              <span className="font-display-xl text-headline-lg text-secondary block mb-8">02</span>
              <h3 className="font-headline-md text-headline-md mb-4 font-bold">Upfront Pre-seed</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Institutional backing at inception. We provide immediate pre-seed capital upon team matching so you can focus entirely on constructing your core product.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-outline-variant/30 flex items-center justify-between text-primary hover:text-secondary transition-colors cursor-pointer">
              <span className="font-button text-button uppercase tracking-wider">Our term sheet</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </div>
          </div>

          {/* Column 3 */}
          <div className="border border-outline-variant p-10 hover:border-secondary transition-all duration-300 flex flex-col justify-between h-full bg-surface-container-lowest">
            <div>
              <span className="font-display-xl text-headline-lg text-secondary block mb-8">03</span>
              <h3 className="font-headline-md text-headline-md mb-4 font-bold">Omnichannel Ecosystem</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Direct connections to enterprise retail channels, supply chains, logistics leaders, and global infrastructure hubs.
              </p>
            </div>
            <div className="mt-8 pt-4 border-t border-outline-variant/30 flex items-center justify-between text-primary hover:text-secondary transition-colors cursor-pointer">
              <span className="font-button text-button uppercase tracking-wider">View network</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How it Works ("The Residency Model") */}
      <section className="py-section-gap bg-surface-container-low border-y border-outline-variant/50">
        <div className="max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
          <div className="grid grid-cols-12 gap-gutter mb-20">
            <div className="col-span-12 lg:col-span-6">
              <span className="font-label-caps text-label-caps text-secondary block mb-4">THE RESIDENCY</span>
              <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold leading-tight">
                Our model. Your timeline.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-6 flex items-end">
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                A structured yet customized pathway designed to take founders from a blank slate to institutional investment ready within weeks.
              </p>
            </div>
          </div>

          <div className="space-y-12">
            {/* Step 1 */}
            <div className="grid grid-cols-12 gap-gutter py-8 border-b border-outline-variant/40 group hover:border-secondary transition-colors">
              <div className="col-span-12 md:col-span-2">
                <span className="font-headline-md text-headline-md text-secondary block">PHASE 01</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant block uppercase tracking-wider mt-1">Weeks 1 - 8</span>
              </div>
              <div className="col-span-12 md:col-span-4 mt-2 md:mt-0">
                <h3 className="font-headline-md text-headline-md font-bold group-hover:text-primary transition-colors">
                  Founder Co-Matching
                </h3>
              </div>
              <div className="col-span-12 md:col-span-6 mt-4 md:mt-0">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  We recruit tier-one business operators and technical pioneers. Through interactive sessions, deep-dive workshops, and trial builds, we help you identify and align with the perfect co-founder.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="grid grid-cols-12 gap-gutter py-8 border-b border-outline-variant/40 group hover:border-secondary transition-colors">
              <div className="col-span-12 md:col-span-2">
                <span className="font-headline-md text-headline-md text-secondary block">PHASE 02</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant block uppercase tracking-wider mt-1">Weeks 9 - 12</span>
              </div>
              <div className="col-span-12 md:col-span-4 mt-2 md:mt-0">
                <h3 className="font-headline-md text-headline-md font-bold group-hover:text-primary transition-colors">
                  Investment & Validation
                </h3>
              </div>
              <div className="col-span-12 md:col-span-6 mt-4 md:mt-0">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Teams formulate their initial commerce thesis and validate it with our network. The Silicon Road Investment Committee reviews and backs approved setups with a pre-seed capital cheque.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="grid grid-cols-12 gap-gutter py-8 border-b border-outline-variant/40 group hover:border-secondary transition-colors">
              <div className="col-span-12 md:col-span-2">
                <span className="font-headline-md text-headline-md text-secondary block">PHASE 03</span>
                <span className="font-label-caps text-[10px] text-on-surface-variant block uppercase tracking-wider mt-1">Post-Investment</span>
              </div>
              <div className="col-span-12 md:col-span-4 mt-2 md:mt-0">
                <h3 className="font-headline-md text-headline-md font-bold group-hover:text-primary transition-colors">
                  Omnichannel Commercialization
                </h3>
              </div>
              <div className="col-span-12 md:col-span-6 mt-4 md:mt-0">
                <p className="font-body-md text-body-md text-on-surface-variant">
                  We unlock pilot testing, scaling routes, and enterprise connections. Our growth team prepares your company for institutional venture backing, heading towards Series A.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Featured Partnerships (FreightFlow showcase with dark green background) */}
      <section className="bg-primary text-on-primary py-section-gap reveal-on-scroll">
        <div className="max-w-container-max mx-auto px-6 md:px-20">
          <div className="grid grid-cols-12 gap-gutter items-center mb-16">
            {/* Left Column: Founder details */}
            <div className="col-span-12 lg:col-span-5 flex flex-col justify-between h-full">
              <div>
                <span className="font-label-caps text-label-caps text-secondary block mb-8 uppercase tracking-widest">SUCCESS STORIES</span>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-full overflow-hidden grayscale border border-outline/20">
                    <img
                      alt="Alex Rivers"
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6G5_XKeIqi6cxHeIiep7iic5R5MAmuONbvnuu_iw8UniUPvh6esKloRlajTwlu1PRqqrHg9s0ENXZdtXDUxwxmKmSBUd3ucMmBbfGs8l1Mw2cDAKl9dCLGvceDvD8pKijj7aMITKBDYr3lrZXOu06X0_KoZ8J71aGJA_MtT0PdoJZQwlczEWrh993TEo-14g71ogMiYFEl4vBmL5U94GuxrZdqDWZ-OvJvDj1EXbumy_B2y4VU5Po_rrkKvp2yh9SmwUFMZFpzoAR"
                    />
                  </div>
                  <div>
                    <h4 className="font-button text-button font-bold uppercase text-on-primary">Alex Rivers</h4>
                    <p className="font-label-caps text-[10px] text-secondary uppercase">Founder & CEO, FreightFlow</p>
                  </div>
                </div>
                <blockquote className="font-body-lg text-body-lg md:text-2xl italic font-normal leading-tight mb-8 text-on-primary/95">
                  &quot;When I started building FreightFlow, I wasn&apos;t trying to create just another logistics firm. I was trying to build the shipping infrastructure I wished I had when I was running e-commerce shops. Silicon Road has been the partner helping us build it.&quot;
                </blockquote>
              </div>
              <button className="self-start bg-secondary text-primary hover:bg-on-primary hover:text-primary transition-all duration-300 px-8 py-3.5 font-button text-button uppercase tracking-widest cursor-pointer active:opacity-75">
                Read Case Study
              </button>
            </div>

            {/* Right Column: Visual Showcase */}
            <div className="col-span-12 lg:col-span-6 lg:col-start-7 relative mt-10 lg:mt-0">
              <div className="aspect-[16/10] overflow-hidden bg-primary-container relative group border border-outline-variant/20">
                <img
                  alt="FreightFlow logistics mockup"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa8WCNoekcWGqG1AgNKdu49qN-yH_M2r__cqQ0CRixPyq5mHfTPqhwZg4jSOrsAogMHkSUVpwB7mMCJZTeJ7lBJwE7KBDC7_s1aAj83LbrCQkjPc6mptJZbcSMWgvHq7LKgKhJ9LdKW22UmU9IX5XPz6z466fkOjsL4AEMK988y9mr2IAJfk6RPmY_ZZtqDTXRT-YwDDgSKTMaN1kdidT14YUAKMTuQr2XIQgjGSP_oTJGLsMCFDyYarGiAl_YACkiUJLNj0kaaxWi"
                />

                {/* Floating Tags */}
                <div className="absolute top-6 left-6 bg-secondary text-primary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold">
                  Autonomous Networks
                </div>
                <div className="absolute bottom-12 left-6 bg-primary text-secondary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold border border-secondary/20">
                  Last-Mile Delivery
                </div>
                <div className="absolute bottom-6 right-6 bg-background text-primary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold">
                  Real-Time Tracking
                </div>
              </div>
            </div>
          </div>

          <div className="text-center pt-8 border-t border-on-primary-container/20">
            <Link href="/portfolio" className="font-button text-button uppercase tracking-widest text-on-primary hover:text-secondary transition-colors inline-flex items-center gap-2">
              Explore all partnerships
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Silicon Insights (Thought Leadership Feed) */}
      <section className="py-section-gap max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-6">
          <div>
            <span className="font-label-caps text-label-caps text-secondary block mb-4">REPORTS & IDEAS</span>
            <h2 className="font-headline-lg text-headline-lg">Silicon Insights</h2>
          </div>
          <Link href="/newsroom" className="font-button text-button uppercase tracking-widest border-b border-primary hover:text-secondary hover:border-secondary transition-all">
            Browse All Insights
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Article 1 */}
          <div className="group border-t border-outline-variant pt-8 flex flex-col justify-between h-full hover:border-secondary transition-colors duration-300">
            <div>
              <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block mb-4">
                Research Report &bull; June 2026
              </span>
              <h3 className="font-headline-md text-[24px] leading-tight font-bold mb-4 group-hover:text-secondary transition-colors">
                The Disaggregation of the Storefront: Post-Headless Commerce
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                How APIs, edge rendering pipelines, and micro-databases are changing consumer brand performance.
              </p>
            </div>
            <Link href="/newsroom" className="mt-8 font-button text-button uppercase tracking-wider inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors">
              Download PDF
              <span className="material-symbols-outlined text-[16px]">download</span>
            </Link>
          </div>

          {/* Article 2 */}
          <div className="group border-t border-outline-variant pt-8 flex flex-col justify-between h-full hover:border-secondary transition-colors duration-300">
            <div>
              <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block mb-4">
                Analysis &bull; May 2026
              </span>
              <h3 className="font-headline-md text-[24px] leading-tight font-bold mb-4 group-hover:text-secondary transition-colors">
                Why Supply Chain Resilience is the New Competitive Moat
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                Examining the logistics technologies securing modern retail nodes against systemic global distribution shocks.
              </p>
            </div>
            <Link href="/newsroom" className="mt-8 font-button text-button uppercase tracking-wider inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors">
              Read Online
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </Link>
          </div>

          {/* Article 3 */}
          <div className="group border-t border-outline-variant pt-8 flex flex-col justify-between h-full hover:border-secondary transition-colors duration-300">
            <div>
              <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block mb-4">
                Whitepaper &bull; April 2026
              </span>
              <h3 className="font-headline-md text-[24px] leading-tight font-bold mb-4 group-hover:text-secondary transition-colors">
                Retail's Generative AI Moment: Beyond the Hype
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant line-clamp-3">
                Actionable frameworks for leveraging machine learning and LLMs in back-office orchestration and supply demand matching.
              </p>
            </div>
            <Link href="/newsroom" className="mt-8 font-button text-button uppercase tracking-wider inline-flex items-center gap-2 text-primary hover:text-secondary transition-colors">
              Download PDF
              <span className="material-symbols-outlined text-[16px]">download</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Global Hubs Region Selector */}
      <section className="py-section-gap bg-surface-container-lowest border-t border-outline-variant/60">
        <div className="max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
          <div className="grid grid-cols-12 gap-gutter mb-12">
            <div className="col-span-12 lg:col-span-6">
              <span className="font-label-caps text-label-caps text-secondary block mb-4">GLOBAL PRESENCE</span>
              <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold leading-tight">
                Find your nearest cohort.
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-gutter">
            {/* Region Selector Tab Buttons */}
            <div className="col-span-12 lg:col-span-4 flex flex-row lg:flex-col gap-4 mb-8 lg:mb-0 border-b lg:border-b-0 lg:border-r border-outline-variant pb-6 lg:pb-0 lg:pr-8">
              {(["Americas", "Europe", "Asia Pacific"] as Region[]).map((region) => (
                <button
                  key={region}
                  onClick={() => setActiveRegion(region)}
                  className={`px-6 py-4 font-headline-md text-[20px] lg:text-[24px] text-left transition-all duration-300 uppercase tracking-widest ${activeRegion === region
                    ? "bg-secondary text-on-secondary font-bold"
                    : "hover:bg-surface-container text-on-surface-variant"
                    }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* Region Cities List */}
            <div className="col-span-12 lg:col-span-8 lg:pl-12">
              <div className="space-y-6">
                {regionsData[activeRegion].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col md:flex-row md:items-center justify-between p-6 border border-outline-variant bg-background hover:border-secondary transition-colors duration-300"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-headline-md text-[22px] font-bold">{item.city}</h3>
                        <span className="bg-primary/5 text-secondary px-2 py-0.5 font-label-caps text-[9px] uppercase tracking-wider font-bold border border-secondary/20">
                          {item.status}
                        </span>
                      </div>
                      <p className="font-body-md text-[15px] text-on-surface-variant">
                        Cohort: <span className="text-primary font-bold font-button">{item.cohort}</span>
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0 flex flex-col md:items-end">
                      <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider block mb-1">
                        Deadline
                      </span>
                      <span className="font-button text-[14px] font-bold text-primary block mb-3">
                        {item.deadline}
                      </span>
                      <button className="bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary px-6 py-2.5 font-button text-[11px] uppercase tracking-widest transition-colors duration-300">
                        Apply Hub
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
