"use client";

import { useEffect } from "react";
import Link from "next/link";
import NetworkShader from "@/components/NetworkShader";

export default function Home() {
  // Intersection Observer for Scroll Animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.15,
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
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) scale(1.02)`;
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

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0 hero-shader-container">
          <NetworkShader />
        </div>
        <div className="relative z-10 max-w-container-max mx-auto px-6 md:px-20 grid grid-cols-12 gap-gutter w-full">
          <div className="col-span-12 md:col-span-10 lg:col-span-8">
            <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-8 leading-none">
              <span className="reveal-text">
                <span>Backing the</span>
              </span>
              <br />
              <span className="reveal-text" style={{ animationDelay: "0.2s" }}>
                <span>Future of Commerce.</span>
              </span>
            </h1>
            <p className="reveal-on-scroll font-body-lg text-body-lg mb-12 text-on-surface-variant max-w-xl">
              We partner with ambitious founders building the next generation of commerce technology. From infrastructure to fintech, we bridge the gap between innovation and legacy retail.
            </p>
            <div className="reveal-on-scroll flex flex-wrap gap-6">
              <Link href="/portfolio">
                <button className="magnetic-button bg-primary text-on-primary px-10 py-5 font-button text-button uppercase tracking-widest hover:bg-secondary-container hover:text-on-secondary-container transition-all duration-300">
                  Explore Portfolio
                </button>
              </Link>
              <Link href="/team">
                <button className="magnetic-button border border-primary text-primary px-10 py-5 font-button text-button uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300">
                  Meet the Team
                </button>
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <span className="material-symbols-outlined text-primary text-4xl">south</span>
        </div>
      </section>

      {/* Thesis Section */}
      <section className="py-section-gap max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 md:col-span-4 mb-12 md:mb-0">
            <span className="font-label-caps text-label-caps text-secondary block mb-4">OUR FOCUS</span>
            <h2 className="font-headline-lg text-headline-lg sticky top-32">The Investment Thesis</h2>
          </div>
          <div className="col-span-12 md:col-span-8">
            <div className="space-y-16">
              {/* Thesis Item 1 */}
              <div className="group border-b border-outline-variant pb-12 reveal-on-scroll">
                <span className="font-display-xl text-headline-md text-surface-container-highest block mb-4">01</span>
                <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-secondary transition-colors">Commerce Infrastructure</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Building the foundational layers for headless commerce, distributed fulfillment, and omnichannel orchestration.</p>
              </div>
              {/* Thesis Item 2 */}
              <div className="group border-b border-outline-variant pb-12 reveal-on-scroll">
                <span className="font-display-xl text-headline-md text-surface-container-highest block mb-4">02</span>
                <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-secondary transition-colors">AI for Commerce</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Leveraging machine learning to personalize customer journeys and automate back-office operations at scale.</p>
              </div>
              {/* Thesis Item 3 */}
              <div className="group border-b border-outline-variant pb-12 reveal-on-scroll">
                <span className="font-display-xl text-headline-md text-surface-container-highest block mb-4">03</span>
                <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-secondary transition-colors">Supply Chain & Logistics</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Modernizing the movement of goods through transparency, robotics, and real-time data intelligence.</p>
              </div>
              {/* Thesis Item 4 */}
              <div className="group border-b border-outline-variant pb-12 reveal-on-scroll">
                <span className="font-display-xl text-headline-md text-surface-container-highest block mb-4">04</span>
                <h3 className="font-headline-md text-headline-md mb-4 group-hover:text-secondary transition-colors">Fintech & Payments</h3>
                <p className="font-body-md text-body-md text-on-surface-variant">Innovating how value is exchanged, credit is scored, and capital is deployed across the commerce lifecycle.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-primary text-on-primary py-section-gap reveal-on-scroll">
        <div className="max-w-container-max mx-auto px-6 md:px-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter text-center md:text-left">
            <div className="reveal-on-scroll">
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg block mb-2">50+</span>
              <span className="font-label-caps text-label-caps text-surface-container-highest uppercase tracking-widest">Portfolio Companies</span>
            </div>
            <div className="reveal-on-scroll" style={{ transitionDelay: "0.1s" }}>
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg block mb-2">$500M+</span>
              <span className="font-label-caps text-label-caps text-surface-container-highest uppercase tracking-widest">Capital Deployed</span>
            </div>
            <div className="reveal-on-scroll" style={{ transitionDelay: "0.2s" }}>
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg block mb-2">15+</span>
              <span className="font-label-caps text-label-caps text-surface-container-highest uppercase tracking-widest">Countries Reached</span>
            </div>
            <div className="reveal-on-scroll" style={{ transitionDelay: "0.3s" }}>
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg block mb-2">1000+</span>
              <span className="font-label-caps text-label-caps text-surface-container-highest uppercase tracking-widest">Founder Network</span>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Highlights */}
      <section className="py-section-gap max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-6">
          <h2 className="font-headline-lg text-headline-lg">Featured Portfolio</h2>
          <Link href="/portfolio" className="font-button text-button uppercase tracking-widest border-b border-primary hover:text-secondary hover:border-secondary transition-all">
            View All Companies
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Company 1 */}
          <div className="portfolio-card group cursor-pointer p-2 rounded-lg">
            <div className="aspect-[4/3] bg-surface-container-low mb-8 overflow-hidden relative">
              <img
                alt="FreightFlow logistics context"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa8WCNoekcWGqG1AgNKdu49qN-yH_M2r__cqQ0CRixPyq5mHfTPqhwZg4jSOrsAogMHkSUVpwB7mMCJZTeJ7lBJwE7KBDC7_s1aAj83LbrCQkjPc6mptJZbcSMWgvHq7LKgKhJ9LdKW22UmU9IX5XPz6z466fkOjsL4AEMK988y9mr2IAJfk6RPmY_ZZtqDTXRT-YwDDgSKTMaN1kdidT14YUAKMTuQr2XIQgjGSP_oTJGLsMCFDyYarGiAl_YACkiUJLNj0kaaxWi"
              />
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </div>
            <span className="font-label-caps text-label-caps text-secondary mb-2 block">LOGISTICS</span>
            <h3 className="font-headline-md text-headline-md mb-3">FreightFlow</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Revolutionizing last-mile delivery through autonomous aerial networks and real-time tracking.</p>
          </div>
          {/* Company 2 */}
          <div className="portfolio-card group cursor-pointer p-2 rounded-lg">
            <div className="aspect-[4/3] bg-surface-container-low mb-8 overflow-hidden relative">
              <img
                alt="PayNode fintech network context"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoF3RzoFI-qezXOj-vje5La1-zuqO_1qqiirEwAB78Es926e7ZhL2fkzBgoCS2fuu2Ggn_VOPdt9W0Gn1vYwbxN2TKKvAV41TQPqH1atxc5Ksw5O-7XtZdSKry_u2jg2WWWk5u5L9KfWO7RU1V3E-NP1ydlZPmyspnsZ-ajDh_5t5cFUezouCM-8REesOYW6r55kNDJTB1brxars8DLNfBSeQj-bOR7cRj0oYHQ-wS2ZgA9FIrsnW7u5Wg8xMT-7r1wcluEiGVEpbE"
              />
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </div>
            <span className="font-label-caps text-label-caps text-secondary mb-2 block">PAYMENTS</span>
            <h3 className="font-headline-md text-headline-md mb-3">PayNode</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Global B2B payment infrastructure built for the complexity of modern cross-border trade.</p>
          </div>
          {/* Company 3 */}
          <div className="portfolio-card group cursor-pointer p-2 rounded-lg">
            <div className="aspect-[4/3] bg-surface-container-low mb-8 overflow-hidden relative">
              <img
                alt="MirrorAI retail context"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnnjlnVxrPraTlT9_a2WREiH2fyC4qU3saBQM2FFJHdPIvIn3yEEfR9BMfnCKKWtf14caKCVqN1rFm_dZPqI0Uk5_FYQk6Jo2H-98zBWEs8MkV20xZ9m8Q-Wm4W0mlN9iKYOWboGdRXr7zGxPJzv1SlbKxv2nKCAMmJUNQTFuhbgsz1tcUULDCfE7sdQasatbB7fGU_X4aqX89hamOOaHmRTep20przYRaOs6ZMqgMTvtDvwnmELLWMvZltMFG9eTK3nsfK6SCGPe9"
              />
              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-10 transition-opacity"></div>
            </div>
            <span className="font-label-caps text-label-caps text-secondary mb-2 block">RETAIL TECH</span>
            <h3 className="font-headline-md text-headline-md mb-3">MirrorAI</h3>
            <p className="font-body-md text-body-md text-on-surface-variant">Next-gen virtual fitting and inventory prediction for the world's leading fashion brands.</p>
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-section-gap bg-surface-container-lowest border-y border-outline-variant reveal-on-scroll">
        <div className="max-w-container-max mx-auto px-6 md:px-20">
          <div className="grid grid-cols-12 gap-gutter items-center">
            <div className="col-span-12 md:col-start-3 md:col-span-8 text-center">
              <span className="material-symbols-outlined text-secondary text-6xl mb-8 reveal-on-scroll">format_quote</span>
              <blockquote className="font-display-xl text-headline-lg italic md:text-5xl leading-tight mb-12 reveal-on-scroll">
                &quot;Silicon Road isn&apos;t just an investor. They are a strategic partner that deeply understands the friction points in global commerce.&quot;
              </blockquote>
              <div className="flex flex-col items-center reveal-on-scroll">
                <cite className="not-italic font-headline-md text-headline-md mb-1">Alex Rivers</cite>
                <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-widest">Founder, GlobalTransit</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News/Journal Section */}
      <section className="py-section-gap max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
        <div className="flex justify-between items-baseline mb-16">
          <h2 className="font-headline-lg text-headline-lg">Silicon Journal</h2>
          <Link href="/newsroom" className="font-button text-button uppercase tracking-widest border-b border-primary hover:text-secondary hover:border-secondary transition-all">
            Archive
          </Link>
        </div>
        <div className="space-y-0">
          <Link href="/newsroom" className="grid grid-cols-12 gap-gutter py-12 border-t border-outline-variant group hover:bg-surface-container-low transition-colors px-4 -mx-4 reveal-on-scroll">
            <div className="col-span-12 md:col-span-2 text-on-surface-variant font-label-caps text-label-caps pt-1">DEC 12, 2024</div>
            <div className="col-span-12 md:col-span-7">
              <h3 className="font-headline-md text-headline-md group-hover:text-secondary transition-colors">The Disaggregation of the Storefront</h3>
            </div>
            <div className="col-span-12 md:col-span-3 flex md:justify-end items-center">
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </div>
          </Link>
          <Link href="/newsroom" className="grid grid-cols-12 gap-gutter py-12 border-t border-outline-variant group hover:bg-surface-container-low transition-colors px-4 -mx-4 reveal-on-scroll">
            <div className="col-span-12 md:col-span-2 text-on-surface-variant font-label-caps text-label-caps pt-1">NOV 28, 2024</div>
            <div className="col-span-12 md:col-span-7">
              <h3 className="font-headline-md text-headline-md group-hover:text-secondary transition-colors">Why Supply Chain Resilience is the New Competitive Moat</h3>
            </div>
            <div className="col-span-12 md:col-span-3 flex md:justify-end items-center">
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </div>
          </Link>
          <Link href="/newsroom" className="grid grid-cols-12 gap-gutter py-12 border-t border-b border-outline-variant group hover:bg-surface-container-low transition-colors px-4 -mx-4 reveal-on-scroll">
            <div className="col-span-12 md:col-span-2 text-on-surface-variant font-label-caps text-label-caps pt-1">OCT 15, 2024</div>
            <div className="col-span-12 md:col-span-7">
              <h3 className="font-headline-md text-headline-md group-hover:text-secondary transition-colors">Retail’s Generative AI Moment: Beyond the Hype</h3>
            </div>
            <div className="col-span-12 md:col-span-3 flex md:justify-end items-center">
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </div>
          </Link>
        </div>
      </section>
    </main>
  );
}
