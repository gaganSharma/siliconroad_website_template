"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Company {
  id: string;
  logoText: string;
  name: string;
  category: string;
  desc: string;
  stage: string;
  hq: string;
  founded?: string;
  quote: string;
  author: string;
}

interface Quote {
  text: string;
  author: string;
  role: string;
  image: string;
}

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [activeQuote, setActiveQuote] = useState(0);

  const categories = [
    "All",
    "AI",
    "Retail Tech",
    "Fintech",
    "Supply Chain",
    "Logistics",
    "Commerce Infrastructure",
  ];

  const companies: Company[] = [
    {
      id: "nexus",
      logoText: "NEXUS",
      name: "Nexus Automation",
      category: "Supply Chain",
      desc: "Proprietary robotics platform optimizing micro-fulfillment centers for rapid urban delivery ecosystems.",
      stage: "Series B",
      hq: "San Francisco",
      founded: "2021",
      quote: "Silicon Road's deep operational expertise in commerce infrastructure changed our trajectory from a hardware vendor to a platform leader.",
      author: "Sarah Chen, CEO",
    },
    {
      id: "lumia",
      logoText: "LUMIA",
      name: "Lumia Analytics",
      category: "Retail Tech",
      desc: "AI-driven predictive inventory management system for global omnichannel retail enterprises.",
      stage: "Series A",
      hq: "London",
      founded: "2020",
      quote: "They don't just write checks; they open doors to the world's largest retailers within weeks.",
      author: "David Ross, Founder",
    },
    {
      id: "krypt",
      logoText: "KRYPT",
      name: "Krypt Ledger",
      category: "Fintech",
      desc: "Cross-border settlement infrastructure utilizing distributed ledger technology for real-time commerce.",
      stage: "Seed",
      hq: "Singapore",
      founded: "2022",
      quote: "The level of conviction they show at the earliest stages is what every founder dreams of in a partner.",
      author: "Marcus Thorne, CEO",
    },
    {
      id: "velox",
      logoText: "VELOX",
      name: "Velox Fleet",
      category: "Logistics",
      desc: "Electrified last-mile delivery network designed for high-density metropolitan areas with zero emissions.",
      stage: "Series C",
      hq: "Berlin",
      founded: "2019",
      quote: "They fundamentally understand the physics of logistics, not just the software of it.",
      author: "Elena Ruiz, Founder",
    },
    {
      id: "orbit",
      logoText: "ORBIT",
      name: "Orbit Stack",
      category: "Commerce Infrastructure",
      desc: "Headless commerce engine for luxury brands requiring extreme customization and global scale.",
      stage: "Series A",
      hq: "Paris",
      founded: "2021",
      quote: "Silicon Road is the only VC that truly understands the nuances of global luxury commerce.",
      author: "Jean-Paul G., CTO",
    },
    {
      id: "genesis",
      logoText: "GENESIS",
      name: "Genesis AI",
      category: "AI",
      desc: "Generative AI for dynamic product photography and immersive virtual storefront experiences.",
      stage: "Seed",
      hq: "New York",
      founded: "2023",
      quote: "The most strategic capital we've raised. Period.",
      author: "Sam Rivera, CEO",
    },
  ];

  const quotes: Quote[] = [
    {
      text: "Silicon Road's deep operational expertise in commerce infrastructure changed our trajectory from a hardware vendor to a platform leader.",
      author: "Sarah Chen",
      role: "CEO, Nexus Automation",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6G5_XKeIqi6cxHeIiep7iic5R5MAmuONbvnuu_iw8UniUPvh6esKloRlajTwlu1PRqqrHg9s0ENXZdtXDUxwxmKmSBUd3ucMmBbfGs8l1Mw2cDAKl9dCLGvceDvD8pKijj7aMITKBDYr3lrZXOu06X0_KoZ8J71aGJA_MtT0PdoJZQwlczEWrh993TEo-14g71ogMiYFEl4vBmL5U94GuxrZdqDWZ-OvJvDj1EXbumy_B2y4VU5Po_rrkKvp2yh9SmwUFMZFpzoAR",
    },
    {
      text: "They don't just write checks; they open doors to the world's largest retailers within weeks. That commercial velocity is unmatched.",
      author: "David Ross",
      role: "Founder, Lumia Analytics",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDa8WCNoekcWGqG1AgNKdu49qN-yH_M2r__cqQ0CRixPyq5mHfTPqhwZg4jSOrsAogMHkSUVpwB7mMCJZTeJ7lBJwE7KBDC7_s1aAj83LbrCQkjPc6mptJZbcSMWgvHq7LKgKhJ9LdKW22UmU9IX5XPz6z466fkOjsL4AEMK988y9mr2IAJfk6RPmY_ZZtqDTXRT-YwDDgSKTMaN1kdidT14YUAKMTuQr2XIQgjGSP_oTJGLsMCFDyYarGiAl_YACkiUJLNj0kaaxWi",
    },
    {
      text: "The level of conviction they show at the earliest stages is what every founder dreams of in an institutional partner.",
      author: "Marcus Thorne",
      role: "CEO, Krypt Ledger",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoF3RzoFI-qezXOj-vje5La1-zuqO_1qqiirEwAB78Es926e7ZhL2fkzBgoCS2fuu2Ggn_VOPdt9W0Gn1vYwbxN2TKKvAV41TQPqH1atxc5Ksw5O-7XtZdSKry_u2jg2WWWk5u5L9KfWO7RU1V3E-NP1ydlZPmyspnsZ-ajDh_5t5cFUezouCM-8REesOYW6r55kNDJTB1brxars8DLNfBSeQj-bOR7cRj0oYHQ-wS2ZgA9FIrsnW7u5Wg8xMT-7r1wcluEiGVEpbE",
    },
  ];

  const filteredCompanies =
    filter === "All"
      ? companies
      : companies.filter((c) => c.category === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filter]);

  return (
    <main className="mt-20 min-h-screen bg-background text-on-background">
      {/* 1. Hero Section (Atomico Headline & Integrated Metrics Grid) */}
      <section className="px-6 md:px-20 py-24 max-w-container-max mx-auto border-b border-outline-variant/30">
        <div className="grid grid-cols-12 gap-gutter items-baseline">
          <div className="col-span-12 lg:col-span-8">
            <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-4">
              OUR PARTNERSHIPS
            </span>
            <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-8 leading-[1.05] tracking-tight">
              We partner with ambitious founders to scale the future of commerce.
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-12">
              Silicon Road Ventures backs pioneers building foundational technologies from Series A and beyond. We bring operational DNA, enterprise retail networks, and capital conviction to every table.
            </p>
          </div>
        </div>

        {/* Integrated Metrics Panel */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter mt-12 pt-12 border-t border-outline-variant/40">
          <div className="border-l border-outline-variant/50 pl-6">
            <span className="font-display-xl text-[44px] md:text-[56px] text-secondary font-bold block mb-1">50+</span>
            <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
              Portfolio Companies
            </span>
          </div>
          <div className="border-l border-outline-variant/50 pl-6">
            <span className="font-display-xl text-[44px] md:text-[56px] text-secondary font-bold block mb-1">$500M+</span>
            <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
              Capital Deployed
            </span>
          </div>
          <div className="border-l border-outline-variant/50 pl-6">
            <span className="font-display-xl text-[44px] md:text-[56px] text-secondary font-bold block mb-1">1000+</span>
            <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
              Founder Network
            </span>
          </div>
          <div className="border-l border-outline-variant/50 pl-6">
            <span className="font-display-xl text-[44px] md:text-[56px] text-secondary font-bold block mb-1">20+</span>
            <span className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-widest">
              Successful Exits
            </span>
          </div>
        </div>
      </section>

      {/* 2. Interactive Portfolio Grid (Filters and Company Cards) */}
      <section className="px-6 md:px-20 py-24 max-w-container-max mx-auto reveal-on-scroll">
        <div className="flex flex-col gap-8 mb-16">
          <div className="flex flex-col gap-2">
            <span className="font-label-caps text-label-caps text-secondary block">COMPANIES</span>
            <h2 className="font-headline-lg text-headline-lg font-bold">The Portfolio Grid</h2>
          </div>

          {/* Sticky Filtering Tabs */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 items-center border-y border-outline-variant/40 py-4">
            <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">Filter By:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-button text-button uppercase tracking-widest transition-all pb-1 ${filter === cat
                    ? "border-b-2 border-secondary text-secondary font-bold"
                    : "text-on-surface-variant hover:text-primary"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {filteredCompanies.map((comp) => (
            <div
              key={comp.id}
              className="portfolio-card relative group border border-outline-variant hover:border-secondary transition-all duration-500 overflow-hidden bg-surface-container-lowest min-h-[420px] flex flex-col justify-between"
            >
              <div className="p-10 flex-grow">
                <div className="h-12 w-32 bg-surface-container-low flex items-center justify-center mb-12 border border-outline-variant/10">
                  <span className="font-headline-md font-bold tracking-widest text-[20px]">{comp.logoText}</span>
                </div>
                <div className="flex flex-col gap-2 mb-6">
                  <span className="font-label-caps text-label-caps text-secondary uppercase">{comp.category}</span>
                  <h3 className="font-headline-md text-headline-md font-bold">{comp.name}</h3>
                </div>
                <p className="font-body-md text-on-surface-variant line-clamp-3">{comp.desc}</p>
              </div>

              <div className="px-10 pb-10">
                <div className="pt-6 border-t border-outline-variant/40 flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                    Stage: {comp.stage}
                  </span>
                  <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </div>

              {/* Hover Quote Overlay Panel */}
              <div className="absolute inset-0 bg-primary p-10 flex flex-col justify-between opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 z-10 text-on-primary">
                <div>
                  <blockquote className="font-body-lg text-on-primary/95 italic mb-8">
                    &quot;{comp.quote}&quot;
                  </blockquote>
                  <span className="font-label-caps text-label-caps text-secondary">— {comp.author}</span>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="flex justify-between text-on-primary border-b border-white/20 pb-2">
                    <span className="font-label-caps text-on-primary-container">HQ</span>
                    <span className="font-button">{comp.hq}</span>
                  </div>
                  {comp.founded && (
                    <div className="flex justify-between text-on-primary border-b border-white/20 pb-2">
                      <span className="font-label-caps text-on-primary-container">Founded</span>
                      <span className="font-button">{comp.founded}</span>
                    </div>
                  )}
                  <button className="mt-4 bg-secondary text-primary hover:bg-on-primary hover:text-primary transition-all duration-300 py-3 font-button uppercase tracking-widest cursor-pointer">
                    View Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. The Scale Platform Grid (Value Add Platform) */}
      <section className="py-section-gap bg-surface-container-low border-y border-outline-variant/40">
        <div className="max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
          <div className="grid grid-cols-12 gap-gutter mb-20">
            <div className="col-span-12 lg:col-span-6">
              <span className="font-label-caps text-label-caps text-secondary block mb-4">THE PLATFORM</span>
              <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold leading-tight">
                Our team at your service.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-6 flex items-end">
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                We don't just invest in your business. We deploy dedicated experts to help you scale operations, recruit leaders, and validate pilots across global markets.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Platform Item 1 */}
            <div className="bg-background border border-outline-variant p-10 hover:border-secondary transition-colors duration-300">
              <span className="material-symbols-outlined text-secondary text-5xl mb-8">groups</span>
              <h3 className="font-headline-md text-[24px] font-bold mb-4">Talent & Leadership</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Building leadership teams that can scale. We help you source top executive roles, form advisory councils, and structure organizational plans.
              </p>
            </div>

            {/* Platform Item 2 */}
            <div className="bg-background border border-outline-variant p-10 hover:border-secondary transition-colors duration-300">
              <span className="material-symbols-outlined text-secondary text-5xl mb-8">storefront</span>
              <h3 className="font-headline-md text-[24px] font-bold mb-4">Enterprise Retail Growth</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Commercial acceleration. We align you directly with enterprise stakeholders, pilot networks, and global retail distribution channels.
              </p>
            </div>

            {/* Platform Item 3 */}
            <div className="bg-background border border-outline-variant p-10 hover:border-secondary transition-colors duration-300">
              <span className="material-symbols-outlined text-secondary text-5xl mb-8">hub</span>
              <h3 className="font-headline-md text-[24px] font-bold mb-4">Policy & Logistics</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Orchestrating complexity. We guide you through cross-border logistics regulation, global supply chain structures, and operational compliance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Founder Spotlight Slider */}
      <section className="py-section-gap max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
        <div className="grid grid-cols-12 gap-gutter items-center">
          <div className="col-span-12 lg:col-span-5 mb-10 lg:mb-0">
            <span className="font-label-caps text-label-caps text-secondary block mb-4">FOUNDER VOICES</span>
            <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold leading-tight mb-8">
              Partnering with impact.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12">
              Hear from the builders who partnered with Silicon Road Ventures to navigate the scale journey.
            </p>

            {/* Quote Selector Controls */}
            <div className="flex gap-4">
              {quotes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveQuote(idx)}
                  className={`w-12 h-12 transition-all font-button text-[14px] font-bold ${activeQuote === idx
                      ? "bg-secondary text-on-secondary"
                      : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container"
                    }`}
                >
                  0{idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 relative">
            <div className="border border-outline-variant p-10 md:p-16 bg-surface-container-lowest transition-all duration-500">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-20 h-20 rounded-full overflow-hidden grayscale border border-outline-variant/30 flex-shrink-0">
                  <img
                    alt={quotes[activeQuote].author}
                    className="w-full h-full object-cover"
                    src={quotes[activeQuote].image}
                  />
                </div>
                <div>
                  <span className="material-symbols-outlined text-secondary text-5xl mb-4 block">format_quote</span>
                  <blockquote className="font-body-lg text-[22px] md:text-[26px] leading-relaxed italic mb-8 text-primary/90">
                    &quot;{quotes[activeQuote].text}&quot;
                  </blockquote>
                  <cite className="not-italic block">
                    <span className="font-headline-md text-[20px] font-bold block">{quotes[activeQuote].author}</span>
                    <span className="font-label-caps text-[11px] text-on-surface-variant uppercase tracking-wider">
                      {quotes[activeQuote].role}
                    </span>
                  </cite>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Investment Philosophy (Stage Focus) */}
      <section className="py-section-gap bg-primary text-on-primary">
        <div className="max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
          <div className="grid grid-cols-12 gap-gutter items-center mb-16">
            <div className="col-span-12 lg:col-span-7">
              <span className="font-label-caps text-label-caps text-secondary block mb-4">INVESTMENT THESIS</span>
              <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold leading-tight">
                Our Focus: Series A to Growth.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-5 flex items-end">
              <p className="font-body-lg text-body-lg text-on-primary/80">
                We invest early when structural validation matters most, committing deep scale support as companies move towards international expansion.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-12 border-t border-on-primary-container/20">
            <div>
              <h3 className="font-headline-md text-secondary mb-4 font-bold">Series A Milestone</h3>
              <p className="font-body-md text-on-primary/90 mb-6">
                Our sweet spot. We lead or co-lead Series A rounds with cheques ranging from $5M to $15M, validating product-market fit and establishing growth baselines.
              </p>
              <ul className="space-y-3 font-button text-[13px] tracking-wide text-secondary uppercase">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span> Product validation
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span> Leadership assembly
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-headline-md text-secondary mb-4 font-bold">Growth Commitments</h3>
              <p className="font-body-md text-on-primary/90 mb-6">
                Supporting international scaling. We offer strong follow-on capital in Series B and C rounds, helping portfolio companies establish multi-market commerce networks.
              </p>
              <ul className="space-y-3 font-button text-[13px] tracking-wide text-secondary uppercase">
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span> International expansion
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">check_circle</span> M&A and global operations
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Latest Insights & Publications */}
      <section className="py-section-gap max-w-container-max mx-auto px-6 md:px-20 reveal-on-scroll">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-6">
          <div>
            <span className="font-label-caps text-label-caps text-secondary block mb-4">PUBLICATIONS</span>
            <h2 className="font-headline-lg text-headline-lg font-bold">Insights & Research</h2>
          </div>
          <Link href="/newsroom" className="font-button text-button uppercase tracking-widest border-b border-primary hover:text-secondary hover:border-secondary transition-all">
            See All News
          </Link>
        </div>

        <div className="space-y-0">
          {/* Article Link 1 */}
          <Link href="/newsroom" className="grid grid-cols-12 gap-gutter py-10 border-t border-outline-variant/60 group hover:bg-surface-container-low transition-colors px-4 -mx-4">
            <div className="col-span-12 md:col-span-2 text-on-surface-variant font-label-caps text-label-caps pt-1">
              JUNE 2026
            </div>
            <div className="col-span-12 md:col-span-8">
              <span className="font-label-caps text-[10px] text-secondary uppercase block mb-1">Logistics Report</span>
              <h3 className="font-headline-md text-[24px] font-bold group-hover:text-secondary transition-colors">
                The Decentralized Fulfillment Nodes: Urban Delivery Dynamics
              </h3>
            </div>
            <div className="col-span-12 md:col-span-2 flex md:justify-end items-center mt-4 md:mt-0">
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </div>
          </Link>

          {/* Article Link 2 */}
          <Link href="/newsroom" className="grid grid-cols-12 gap-gutter py-10 border-t border-outline-variant/60 group hover:bg-surface-container-low transition-colors px-4 -mx-4">
            <div className="col-span-12 md:col-span-2 text-on-surface-variant font-label-caps text-label-caps pt-1">
              MAY 2026
            </div>
            <div className="col-span-12 md:col-span-8">
              <span className="font-label-caps text-[10px] text-secondary uppercase block mb-1">Retail AI</span>
              <h3 className="font-headline-md text-[24px] font-bold group-hover:text-secondary transition-colors">
                Predictive Commerce: Managing Demand Shifts in Omni-channels
              </h3>
            </div>
            <div className="col-span-12 md:col-span-2 flex md:justify-end items-center mt-4 md:mt-0">
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </div>
          </Link>

          {/* Article Link 3 */}
          <Link href="/newsroom" className="grid grid-cols-12 gap-gutter py-10 border-t border-b border-outline-variant/60 group hover:bg-surface-container-low transition-colors px-4 -mx-4">
            <div className="col-span-12 md:col-span-2 text-on-surface-variant font-label-caps text-label-caps pt-1">
              APRIL 2026
            </div>
            <div className="col-span-12 md:col-span-8">
              <span className="font-label-caps text-[10px] text-secondary uppercase block mb-1">Global Fintech</span>
              <h3 className="font-headline-md text-[24px] font-bold group-hover:text-secondary transition-colors">
                Settling Trade: Distributed Ledgers in Cross-border Commerce
              </h3>
            </div>
            <div className="col-span-12 md:col-span-2 flex md:justify-end items-center mt-4 md:mt-0">
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">arrow_forward</span>
            </div>
          </Link>
        </div>
      </section>

      {/* 7. Call to Action (Pitch Submission Box) */}
      <section className="px-6 md:px-20 py-24 max-w-container-max mx-auto text-center reveal-on-scroll">
        <div className="bg-surface-container p-12 md:p-20 border border-outline-variant/70">
          <h2 className="font-display-xl text-display-xl-mobile md:text-headline-lg font-bold mb-6">
            Building the next giant in commerce?
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
            Whether you are planning a Series A round or seeking an operational platform partner to scale globally, we would love to hear your story.
          </p>
          <button className="magnetic-button bg-primary text-on-primary hover:bg-secondary hover:text-on-secondary px-12 py-5 font-button text-button uppercase tracking-widest transition-all duration-300 group inline-flex items-center gap-4">
            Pitch Your Company
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </button>
        </div>
      </section>
    </main>
  );
}
