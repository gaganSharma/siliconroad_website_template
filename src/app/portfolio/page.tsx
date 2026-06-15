"use client";

import { useState, useEffect } from "react";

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

export default function Portfolio() {
  const [filter, setFilter] = useState("All");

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

  const filteredCompanies =
    filter === "All"
      ? companies
      : companies.filter((c) => c.category === filter);

  useEffect(() => {
    // Scroll reveals and animations hook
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
  }, [filter]); // Re-observe when items refresh due to filtering

  return (
    <main className="mt-20 min-h-screen bg-background">
      {/* Hero Section */}
      <section className="px-6 md:px-20 py-24 max-w-container-max mx-auto">
        <div className="grid grid-cols-12 gap-gutter">
          <div className="col-span-12 md:col-span-8">
            <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-12">
              The Companies Building Tomorrow&apos;s Commerce.
            </h1>
          </div>
          <div className="col-span-12 md:col-start-9 md:col-span-4 flex flex-col justify-end pb-4">
            <p className="font-body-lg text-body-lg text-on-surface-variant italic border-l-2 border-primary pl-6">
              We invest in the fundamental layers of the global economy, from the warehouse floor to the consumer&apos;s doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Sticky Panel */}
      <section className="px-6 md:px-20 py-8 sticky top-20 bg-background z-40 border-b border-outline-variant">
        <div className="max-w-container-max mx-auto flex flex-wrap gap-x-8 gap-y-4 items-center">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">Filter By:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-button text-button uppercase tracking-widest transition-all pb-1 ${
                filter === cat
                  ? "border-b-2 border-secondary text-secondary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="px-6 md:px-20 py-24 max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
          {filteredCompanies.map((comp) => (
            <div
              key={comp.id}
              className="portfolio-card relative group border border-outline-variant hover:border-primary transition-all duration-500 overflow-hidden bg-white min-h-[420px] flex flex-col justify-between"
            >
              <div className="p-10 flex-grow">
                <div className="h-12 w-32 bg-surface-container-low flex items-center justify-center mb-12">
                  <span className="font-headline-md font-bold tracking-widest">{comp.logoText}</span>
                </div>
                <div className="flex flex-col gap-2 mb-6">
                  <span className="font-label-caps text-label-caps text-secondary uppercase">{comp.category}</span>
                  <h3 className="font-headline-md text-headline-md">{comp.name}</h3>
                </div>
                <p className="font-body-md text-on-surface-variant line-clamp-3">{comp.desc}</p>
              </div>

              <div className="px-10 pb-10">
                <div className="pt-6 border-t border-outline-variant flex justify-between items-center">
                  <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                    Stage: {comp.stage}
                  </span>
                  <span className="material-symbols-outlined text-primary">arrow_forward</span>
                </div>
              </div>

              {/* Hover Overlay Panel */}
              <div className="absolute inset-0 bg-primary p-10 flex flex-col justify-between opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 z-10">
                <div>
                  <p className="font-body-lg text-on-primary italic mb-8">
                    &quot;{comp.quote}&quot;
                  </p>
                  <span className="font-label-caps text-label-caps text-secondary-container">— {comp.author}</span>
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
                  <button className="mt-4 bg-secondary-container text-on-secondary-fixed py-3 font-button uppercase tracking-widest cursor-pointer active:opacity-75">
                    View Case Study
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section */}
      <section className="bg-primary text-on-primary py-section-gap overflow-hidden relative">
        <div className="px-6 md:px-20 max-w-container-max mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter text-center md:text-left">
            <div className="flex flex-col gap-4 border-l border-white/20 pl-6">
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg text-secondary-container">120+</span>
              <span className="font-label-caps text-label-caps uppercase tracking-widest opacity-60">Investments</span>
            </div>
            <div className="flex flex-col gap-4 border-l border-white/20 pl-6">
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg text-secondary-container">15</span>
              <span className="font-label-caps text-label-caps uppercase tracking-widest opacity-60">Countries</span>
            </div>
            <div className="flex flex-col gap-4 border-l border-white/20 pl-6">
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg text-secondary-container">22</span>
              <span className="font-label-caps text-label-caps uppercase tracking-widest opacity-60">Exits</span>
            </div>
            <div className="flex flex-col gap-4 border-l border-white/20 pl-6">
              <span className="font-display-xl text-display-xl-mobile md:text-headline-lg text-secondary-container">$1.4B+</span>
              <span className="font-label-caps text-label-caps uppercase tracking-widest opacity-60">Follow-on Funding</span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 md:px-20 py-section-gap max-w-container-max mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-headline-lg text-display-xl-mobile md:text-headline-lg mb-12">Building the future of commerce?</h2>
          <button className="bg-primary text-on-primary px-12 py-5 font-button text-button uppercase tracking-widest hover:bg-secondary-container hover:text-on-secondary-fixed transition-all duration-300 group inline-flex items-center gap-4 cursor-pointer">
            Pitch Your Company
            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>
          </button>
        </div>
      </section>
    </main>
  );
}
