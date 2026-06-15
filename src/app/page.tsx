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

      {/* 2. Featured Partnerships (Full-Screen Sticky Stacking Cards Showcase) */}
      <section className="bg-primary text-on-primary">
        <div className="relative">
          {/* Card 1: FreightFlow */}
          <div className="sticky top-0 bg-[#000800] border-b border-outline-variant/10 min-h-screen w-full flex items-center shadow-[0_-15px_30px_-15px_rgba(250,216,20,0.15)] transition-all duration-300">
            <div className="max-w-container-max mx-auto px-6 md:px-20 grid grid-cols-12 gap-gutter items-center w-full py-24">
              <div className="col-span-12 mb-12">
                <span className="font-label-caps text-label-caps text-secondary block mb-2 uppercase tracking-widest">SUCCESS STORIES</span>
                <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold leading-none text-on-primary">Featured Partnerships</h2>
              </div>

              {/* Left Column: Founder details */}
              <div className="col-span-12 lg:col-span-5 flex flex-col justify-between h-full">
                <div>
                  <span className="font-label-caps text-[10px] text-secondary block mb-6 uppercase tracking-wider font-bold">CASE STUDY 01</span>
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
                <button className="self-start bg-secondary text-primary hover:bg-on-primary hover:text-primary transition-all duration-300 px-8 py-3.5 font-button text-button uppercase tracking-widest cursor-pointer">
                  Read Story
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
          </div>

          {/* Card 2: PayNode */}
          <div className="sticky top-0 bg-[#060e05] border-b border-outline-variant/10 min-h-screen w-full flex items-center shadow-[0_-15px_30px_-15px_rgba(250,216,20,0.15)] transition-all duration-300">
            <div className="max-w-container-max mx-auto px-6 md:px-20 grid grid-cols-12 gap-gutter items-center w-full py-24">
              {/* Left Column: Founder details */}
              <div className="col-span-12 lg:col-span-5 flex flex-col justify-between h-full">
                <div>
                  <span className="font-label-caps text-[10px] text-secondary block mb-6 uppercase tracking-wider font-bold">CASE STUDY 02</span>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden grayscale border border-outline/20">
                      <img
                        alt="Sarah Chen"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6G5_XKeIqi6cxHeIiep7iic5R5MAmuONbvnuu_iw8UniUPvh6esKloRlajTwlu1PRqqrHg9s0ENXZdtXDUxwxmKmSBUd3ucMmBbfGs8l1Mw2cDAKl9dCLGvceDvD8pKijj7aMITKBDYr3lrZXOu06X0_KoZ8J71aGJA_MtT0PdoJZQwlczEWrh993TEo-14g71ogMiYFEl4vBmL5U94GuxrZdqDWZ-OvJvDj1EXbumy_B2y4VU5Po_rrkKvp2yh9SmwUFMZFpzoAR"
                      />
                    </div>
                    <div>
                      <h4 className="font-button text-button font-bold uppercase text-on-primary">Sarah Chen</h4>
                      <p className="font-label-caps text-[10px] text-secondary uppercase">CEO, PayNode</p>
                    </div>
                  </div>
                  <blockquote className="font-body-lg text-body-lg md:text-2xl italic font-normal leading-tight mb-8 text-on-primary/95">
                    &quot;PayNode&apos;s borderless settlement engine is designed for the absolute complexity of modern cross-border transactions. With Silicon Road&apos;s deep expertise in global fintech frameworks, we scaled commercial velocity by 10x in our first year.&quot;
                  </blockquote>
                </div>
                <button className="self-start bg-secondary text-primary hover:bg-on-primary hover:text-primary transition-all duration-300 px-8 py-3.5 font-button text-button uppercase tracking-widest cursor-pointer">
                  Read Story
                </button>
              </div>

              {/* Right Column: Visual Showcase */}
              <div className="col-span-12 lg:col-span-6 lg:col-start-7 relative mt-10 lg:mt-0">
                <div className="aspect-[16/10] overflow-hidden bg-primary-container relative group border border-outline-variant/20">
                  <img
                    alt="PayNode ledger mockup"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoF3RzoFI-qezXOj-vje5La1-zuqO_1qqiirEwAB78Es926e7ZhL2fkzBgoCS2fuu2Ggn_VOPdt9W0Gn1vYwbxN2TKKvAV41TQPqH1atxc5Ksw5O-7XtZdSKry_u2jg2WWWk5u5L9KfWO7RU1V3E-NP1ydlZPmyspnsZ-ajDh_5t5cFUezouCM-8REesOYW6r55kNDJTB1brxars8DLNfBSeQj-bOR7cRj0oYHQ-wS2ZgA9FIrsnW7u5Wg8xMT-7r1wcluEiGVEpbE"
                  />
                  {/* Floating Tags */}
                  <div className="absolute top-6 left-6 bg-secondary text-primary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold">
                    Cross-Border Settlement
                  </div>
                  <div className="absolute bottom-12 left-6 bg-primary text-secondary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold border border-secondary/20">
                    Real-Time Ledger
                  </div>
                  <div className="absolute bottom-6 right-6 bg-background text-primary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold">
                    B2B Commerce
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: MirrorAI */}
          <div className="sticky top-0 bg-[#0d150c] border-b border-outline-variant/10 min-h-screen w-full flex items-center shadow-[0_-15px_30px_-15px_rgba(250,216,20,0.15)] transition-all duration-300">
            <div className="max-w-container-max mx-auto px-6 md:px-20 grid grid-cols-12 gap-gutter items-center w-full py-24">
              {/* Left Column: Founder details */}
              <div className="col-span-12 lg:col-span-5 flex flex-col justify-between h-full">
                <div>
                  <span className="font-label-caps text-[10px] text-secondary block mb-6 uppercase tracking-wider font-bold">CASE STUDY 03</span>
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-full overflow-hidden grayscale border border-outline/20">
                      <img
                        alt="Sam Rivera"
                        className="w-full h-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa8WCNoekcWGqG1AgNKdu49qN-yH_M2r__cqQ0CRixPyq5mHfTPqhwZg4jSOrsAogMHkSUVpwB7mMCJZTeJ7lBJwE7KBDC7_s1aAj83LbrCQkjPc6mptJZbcSMWgvHq7LKgKhJ9LdKW22UmU9IX5XPz6z466fkOjsL4AEMK988y9mr2IAJfk6RPmY_ZZtqDTXRT-YwDDgSKTMaN1kdidT14YUAKMTuQr2XIQgjGSP_oTJGLsMCFDyYarGiAl_YACkiUJLNj0kaaxWi"
                      />
                    </div>
                    <div>
                      <h4 className="font-button text-button font-bold uppercase text-on-primary">Sam Rivera</h4>
                      <p className="font-label-caps text-[10px] text-secondary uppercase">Co-Founder & CTO, MirrorAI</p>
                    </div>
                  </div>
                  <blockquote className="font-body-lg text-body-lg md:text-2xl italic font-normal leading-tight mb-8 text-on-primary/95">
                    &quot;MirrorAI is changing virtual fitting and inventory prediction at scale. The Silicon Road team plugged us directly into live pilots with global retailers, taking us from sandbox tests to production margins in under three months.&quot;
                  </blockquote>
                </div>
                <button className="self-start bg-secondary text-primary hover:bg-on-primary hover:text-primary transition-all duration-300 px-8 py-3.5 font-button text-button uppercase tracking-widest cursor-pointer">
                  Read Story
                </button>
              </div>

              {/* Right Column: Visual Showcase */}
              <div className="col-span-12 lg:col-span-6 lg:col-start-7 relative mt-10 lg:mt-0">
                <div className="aspect-[16/10] overflow-hidden bg-primary-container relative group border border-outline-variant/20">
                  <img
                    alt="MirrorAI virtual showroom mockup"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnnjlnVxrPraTlT9_a2WREiH2fyC4qU3saBQM2FFJHdPIvIn3yEEfR9BMfnCKKWtf14caKCVqN1rFm_dZPqI0Uk5_FYQk6Jo2H-98zBWEs8MkV20xZ9m8Q-Wm4W0mlN9iKYOWboGdRXr7zGxPJzv1SlbKxv2nKCAMmJUNQTFuhbgsz1tcUULDCfE7sdQasatbB7fGU_X4aqX89hamOOaHmRTep20przYRaOs6ZMqgMTvtDvwnmELLWMvZltMFG9eTK3nsfK6SCGPe9"
                  />
                  {/* Floating Tags */}
                  <div className="absolute top-6 left-6 bg-secondary text-primary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold">
                    Predictive Inventory
                  </div>
                  <div className="absolute bottom-12 left-6 bg-primary text-secondary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold border border-secondary/20">
                    Generative Virtual Fitting
                  </div>
                  <div className="absolute bottom-6 right-6 bg-background text-primary px-4 py-1.5 font-label-caps text-[10px] uppercase tracking-wider font-bold">
                    Omnichannel AI
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0d150c] text-center pb-24">
          <Link href="/portfolio" className="font-button text-button uppercase tracking-widest text-on-primary hover:text-secondary transition-colors inline-flex items-center gap-2">
            Explore all partnerships
            <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
          </Link>
        </div>
      </section>

      {/* 3. How it Works ("The Residency Model") */}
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

      {/* 4. Silicon Insights (Thought Leadership Feed) */}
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

    </main>
  );
}
