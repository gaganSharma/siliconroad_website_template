"use client";

import { useState, useEffect, useRef } from "react";

interface Article {
  id: string;
  category: string;
  readTime: string;
  title: string;
  desc: string;
  date: string;
  imgUrl: string;
  alt: string;
}

export default function Newsroom() {
  const [filter, setFilter] = useState("ALL");
  const subscribeSectionRef = useRef<HTMLDivElement>(null);

  const articles: Article[] = [
    {
      id: "art1",
      category: "MARKET INSIGHTS",
      readTime: "5 MIN READ",
      title: "The Psychology of Post-Purchase: Why Experience Trumps Product.",
      desc: "An exploration into how behavioral economics is reshaping the checkout experience for Gen Z consumers.",
      date: "DEC 05, 2026",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx4LDVsnduTHTomUGxuv88ZLYCQXpJke3b9opnG0hCr2V_x_M5ZBaA5VGGUkcESY0xBW_hYppvojhsqzYRodvjhtsbsUbiYe4hONKdKiJjbjzPL3S4elmJnrJ7XBsWdWYYg3_K3JG_9sI0rXn1EsFXxbtGoWo0xY-Wig1wr3JNv54Ss-eFj9qUfcrlAuAmHwpmuHR8QGg69mCeZA5ngkpzzwBLMn5aKNcqoT3gC8Qei2b5XeSvGOzCemLkFSFEDlVFr5DvTGOmHy4o",
      alt: "Modern retail storefront design",
    },
    {
      id: "art2",
      category: "FOUNDER STORIES",
      readTime: "7 MIN READ",
      title: "Zero to Scale: Lessons from the Frontlines of Social Commerce.",
      desc: "Sarah Jenkins shares the brutal reality of scaling a cross-border logistics platform during a global crisis.",
      date: "NOV 18, 2026",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuGgYSqYkiGyjh8PyDiE4un0HlHFehmfGzZCO7Nr72BVYszl2o05bRglLKgaAIthGvLhHbjPoo45bUovQan-Or95lptDWl-kneltie3OdrUwjtweMlZlQOLd9cSbx4RfsqUXalmVYkW02G-LdITklKZML5jzkHCXNARDyq65pBZTyUTR66Qk0_bIEQvJ6aXIdP7xcOK86WM659oCZX9HSTxshbJtL1MwVi_g5FOzK_l32DLx6q1z7XFCfqjsbkzTqYKh_v-0YTvFp9",
      alt: "Founders talking in office",
    },
    {
      id: "art3",
      category: "INVESTMENT ANNOUNCEMENTS",
      readTime: "4 MIN READ",
      title: "Announcing Our Series B Lead in Neural-Cart AI.",
      desc: "The next evolution of predictive inventory management is here, and it's powered by autonomous neural networks.",
      date: "OCT 12, 2026",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhUu1rvsaAbDceNe52bdx_Pr_5uLNrYw28fPZGnvOoYViEFw3X4fOWJo8cdGx2CkkyFIjJkpSBQFIPsfs3dGziRoQEng7FcDfK-tAzb_1NIeuxK_jOPHrsz-S-usdhYIjdOYlo57kPNgSO6xK7LH2UzR7X7woFd4h1HCZh_qPlDy7GSDjx5L6x_0ITQU1nsgq8_6nPIJHZcJhoSLNQ2Kts8tOcD3jb_OstjHqD9HmVQTLpHGyYUbDU_2pG7a0spiLvo-TIOYSQv7T_",
      alt: "Server room network cabling",
    },
  ];

  const filteredArticles =
    filter === "ALL"
      ? articles
      : articles.filter((a) => a.category === filter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100");
            entry.target.classList.remove("opacity-0", "translate-y-10");
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal-element").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [filter]);

  const scrollToSubscribe = () => {
    subscribeSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-background text-on-background">
      {/* 1. Antler-style 'Further — Faster' Hero Section (Wrapped in Dark Panel) */}
      <section className="bg-primary text-on-primary pt-32 pb-24 border-b border-outline-variant/10">
        <div className="max-w-container-max mx-auto px-6 md:px-20">
          
          {/* Header text and CTA controls */}
          <div className="grid grid-cols-12 gap-gutter mb-16 items-start">
            <div className="col-span-12 lg:col-span-8">
              <span className="font-label-caps text-label-caps text-secondary uppercase tracking-widest block mb-4">
                NEWS & INSIGHTS
              </span>
              <h1 className="font-display-xl text-[64px] md:text-[88px] leading-[0.95] tracking-tight mb-8">
                <span className="block font-bold">FURTHER</span>
                <span className="block font-light italic font-body-md text-secondary mt-2">—FASTER</span>
              </h1>
              <p className="font-body-lg text-body-lg text-on-primary/80 max-w-2xl">
                Silicon Road founders are solving the world's biggest commerce tech challenges. Build fast. Access capital. And scale through our extraordinary global network of builders, retail partners, and investors.
              </p>
            </div>
            
            <div className="col-span-12 lg:col-span-4 flex flex-wrap gap-4 lg:justify-end mt-6 lg:mt-0">
              <button 
                onClick={scrollToSubscribe}
                className="bg-secondary text-primary border border-secondary px-8 py-4 font-button text-button uppercase tracking-widest hover:bg-on-primary hover:text-primary hover:border-primary transition-all duration-300"
              >
                Subscribe
              </button>
              <button 
                onClick={() => {
                  const el = document.getElementById("journal-section");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
                className="border border-on-primary text-on-primary px-8 py-4 font-button text-button uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-all duration-300"
              >
                Browse Reports
              </button>
            </div>
          </div>

          {/* Asymmetric Grid Layout matching Antler screenshot */}
          <div className="grid grid-cols-12 gap-8 items-stretch">
            
            {/* Column 1: Left tall vertical card */}
            <div className="col-span-12 lg:col-span-4 flex flex-col bg-surface-container-lowest text-primary group cursor-pointer hover:border-secondary border border-transparent transition-all duration-300">
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  alt="Founders talking in office"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuGgYSqYkiGyjh8PyDiE4un0HlHFehmfGzZCO7Nr72BVYszl2o05bRglLKgaAIthGvLhHbjPoo45bUovQan-Or95lptDWl-kneltie3OdrUwjtweMlZlQOLd9cSbx4RfsqUXalmVYkW02G-LdITklKZML5jzkHCXNARDyq65pBZTyUTR66Qk0_bIEQvJ6aXIdP7xcOK86WM659oCZX9HSTxshbJtL1MwVi_g5FOzK_l32DLx6q1z7XFCfqjsbkzTqYKh_v-0YTvFp9"
                />
              </div>
              <div className="p-8 flex-grow flex flex-col justify-between">
                <div>
                  <span className="font-label-caps text-[10px] text-secondary uppercase tracking-wider block mb-2">
                    FOUNDER STORIES &bull; 7 MIN READ
                  </span>
                  <h3 className="font-headline-md text-[22px] font-bold leading-tight mb-4 group-hover:text-secondary transition-colors">
                    Zero to Scale: Lessons from the Frontlines of Social Commerce
                  </h3>
                  <p className="font-body-md text-[15px] text-on-surface-variant line-clamp-3">
                    Sarah Jenkins shares the brutal reality of scaling a cross-border logistics platform during a global crisis.
                  </p>
                </div>
                <span className="font-button text-[12px] uppercase tracking-wider text-primary group-hover:text-secondary transition-colors inline-flex items-center gap-2 mt-6 pt-4 border-t border-outline-variant/30">
                  Read Interview <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </div>

            {/* Column 2: Middle column with two cards */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
              {/* Top horizontal card */}
              <div className="flex flex-col bg-surface-container-low text-primary group cursor-pointer hover:border-secondary border border-transparent transition-all duration-300">
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    alt="AI server network node"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhUu1rvsaAbDceNe52bdx_Pr_5uLNrYw28fPZGnvOoYViEFw3X4fOWJo8cdGx2CkkyFIjJkpSBQFIPsfs3dGziRoQEng7FcDfK-tAzb_1NIeuxK_jOPHrsz-S-usdhYIjdOYlo57kPNgSO6xK7LH2UzR7X7woFd4h1HCZh_qPlDy7GSDjx5L6x_0ITQU1nsgq8_6nPIJHZcJhoSLNQ2Kts8tOcD3jb_OstjHqD9HmVQTLpHGyYUbDU_2pG7a0spiLvo-TIOYSQv7T_"
                  />
                </div>
                <div className="p-8">
                  <span className="font-label-caps text-[10px] text-secondary uppercase tracking-wider block mb-2">
                    COMMERCE AI &bull; 5 MIN READ
                  </span>
                  <h3 className="font-headline-md text-[20px] font-bold leading-tight mb-2 group-hover:text-secondary transition-colors">
                    Announcing Series B in Neural-Cart AI
                  </h3>
                  <p className="font-body-md text-[14px] text-on-surface-variant line-clamp-2">
                    Predictive inventory models scaling global supply chain nodes autonomously.
                  </p>
                </div>
              </div>

              {/* Bottom text outline card */}
              <div className="flex-grow bg-surface-container-lowest border border-white/10 p-8 flex flex-col justify-between group cursor-pointer hover:border-secondary transition-all duration-300 text-primary">
                <div>
                  <span className="font-label-caps text-[10px] text-secondary uppercase tracking-wider block mb-4">
                    FOR INVESTORS
                  </span>
                  <h3 className="font-headline-md text-[19px] font-bold leading-snug text-on-surface">
                    Join our global co-investment syndicate backing commerce tech leaders from day zero.
                  </h3>
                </div>
                <span className="font-button text-[11px] uppercase tracking-wider text-on-surface-variant group-hover:text-secondary transition-colors inline-flex items-center gap-2 pt-4 border-t border-outline-variant/20">
                   Syndicate Portal <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </span>
              </div>
            </div>

            {/* Column 3: Right column with two cards */}
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-8">
              {/* Top horizontal white logo card */}
              <div className="bg-surface-container-lowest border border-white/10 p-8 flex flex-col justify-between group cursor-pointer hover:border-secondary transition-all duration-300 text-primary">
                <div>
                  <div className="flex gap-4 items-center mb-6 opacity-60 group-hover:opacity-100 transition-opacity">
                    <span className="font-label-caps font-black tracking-widest text-[11px]">NEXUS</span>
                    <span className="w-1.5 h-1.5 bg-outline rounded-full"></span>
                    <span className="font-label-caps font-black tracking-widest text-[11px]">LUMIA</span>
                    <span className="w-1.5 h-1.5 bg-outline rounded-full"></span>
                    <span className="font-label-caps font-black tracking-widest text-[11px]">KRYPT</span>
                  </div>
                  <span className="font-label-caps text-[10px] text-secondary uppercase tracking-wider block mb-2">
                    PORTFOLIO INDEX
                  </span>
                  <h3 className="font-headline-md text-[19px] font-bold leading-snug text-on-surface">
                    Read pilot test results, case studies, and performance audits from our fast-growing commerce stack.
                  </h3>
                </div>
                <span className="font-button text-[11px] uppercase tracking-wider text-on-surface-variant group-hover:text-secondary transition-colors inline-flex items-center gap-2 pt-4 border-t border-outline-variant/20">
                  Explore Investments <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </span>
              </div>

              {/* Bottom tall vertical location card with green canvas and cityscape */}
              <div className="flex-grow bg-surface-dim text-primary p-8 flex flex-col justify-between group cursor-pointer hover:border-secondary border border-transparent transition-all duration-300 relative overflow-hidden min-h-[280px]">
                <div className="relative z-10">
                  <span className="font-label-caps text-[10px] text-secondary uppercase tracking-wider block mb-2">
                    FIND YOUR HUB
                  </span>
                  <h3 className="font-headline-md text-[20px] font-bold leading-tight mb-4 text-on-surface">
                    Explore our active residency hubs across the US, Europe, and Asia.
                  </h3>
                </div>
                
                {/* Cityscape bottom Graphic placeholder */}
                <div className="absolute bottom-0 left-0 right-0 h-[100px] opacity-20 group-hover:opacity-30 transition-opacity z-0">
                  <img
                    alt="Skyline graphics"
                    className="w-full h-full object-cover object-bottom"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDa8WCNoekcWGqG1AgNKdu49qN-yH_M2r__cqQ0CRixPyq5mHfTPqhwZg4jSOrsAogMHkSUVpwB7mMCJZTeJ7lBJwE7KBDC7_s1aAj83LbrCQkjPc6mptJZbcSMWgvHq7LKgKhJ9LdKW22UmU9IX5XPz6z466fkOjsL4AEMK988y9mr2IAJfk6RPmY_ZZtqDTXRT-YwDDgSKTMaN1kdidT14YUAKMTuQr2XIQgjGSP_oTJGLsMCFDyYarGiAl_YACkiUJLNj0kaaxWi"
                  />
                </div>
                
                <span className="font-button text-[11px] uppercase tracking-wider text-on-surface-variant group-hover:text-secondary transition-colors inline-flex items-center gap-2 relative z-10">
                  Hub Locations <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. Editorial Grid (Journal Section) */}
      <section id="journal-section" className="max-w-container-max mx-auto px-6 md:px-20 py-24 reveal-element transition-all duration-1000">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12 border-b border-primary pb-4 gap-4">
          <h2 className="font-headline-lg text-headline-lg font-bold">Journal Feed</h2>
          <div className="flex gap-8">
            {["ALL", "FOUNDER STORIES", "MARKET INSIGHTS"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-label-caps text-label-caps ${
                  filter === cat ? "text-secondary border-b border-secondary font-bold" : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-y-20 gap-x-gutter">
          {filteredArticles.map((art) => (
            <article key={art.id} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 bg-surface-container">
                <img
                  alt={art.alt}
                  className="w-full h-full object-cover grayscale group-hover:scale-105 transition-editorial duration-1000"
                  src={art.imgUrl}
                />
              </div>
              <span className="font-label-caps text-label-caps text-secondary mb-2 block">{art.category}</span>
              <h4 className="font-headline-md text-headline-md mb-4 leading-tight font-bold">{art.title}</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">{art.desc}</p>
              <span className="font-button text-button uppercase tracking-widest border-b border-primary">
                Read Article
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* 3. Premium Downloads */}
      <section className="bg-primary text-on-primary py-section-gap reveal-element transition-all duration-1000">
        <div className="max-w-container-max mx-auto px-6 md:px-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <p className="font-label-caps text-label-caps text-secondary-container mb-4">PREMIUM DOWNLOADS</p>
              <h2 className="font-display-xl text-headline-lg lg:text-display-xl leading-none">
                The 2026 Commerce State of the Union.
              </h2>
            </div>
            <button className="bg-on-primary text-primary px-10 py-5 font-button text-button uppercase tracking-widest hover:bg-secondary-container transition-editorial cursor-pointer active:opacity-80">
              Download Report
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter border-t border-on-surface-variant/30 pt-16">
            {/* Report 1 */}
            <div className="group cursor-pointer">
              <div className="bg-surface-container-low aspect-[1/1.41] p-8 mb-6 relative overflow-hidden text-primary">
                <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="h-full border border-primary/10 flex flex-col justify-between p-4">
                  <span className="font-label-caps text-[10px] text-primary">WHITE PAPER // 042</span>
                  <div className="font-headline-md text-primary leading-tight">AI in Retail: Beyond the Hype</div>
                </div>
              </div>
              <p className="font-label-caps text-label-caps text-secondary-container">PDF / 4.2MB</p>
            </div>
            {/* Report 2 */}
            <div className="group cursor-pointer">
              <div className="bg-surface-container-low aspect-[1/1.41] p-8 mb-6 relative overflow-hidden text-primary">
                <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="h-full border border-primary/10 flex flex-col justify-between p-4">
                  <span className="font-label-caps text-[10px] text-primary">SECTOR BRIEF // 019</span>
                  <div className="font-headline-md text-primary leading-tight">The Future of Circular Economy</div>
                </div>
              </div>
              <p className="font-label-caps text-label-caps text-secondary-container">PDF / 2.8MB</p>
            </div>
            {/* Report 3 */}
            <div className="group cursor-pointer">
              <div className="bg-surface-container-low aspect-[1/1.41] p-8 mb-6 relative overflow-hidden text-primary">
                <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="h-full border border-primary/10 flex flex-col justify-between p-4">
                  <span className="font-label-caps text-[10px] text-primary">CASE STUDY // 088</span>
                  <div className="font-headline-md text-primary leading-tight">Scaling Direct-to-Consumer Globally</div>
                </div>
              </div>
              <p className="font-label-caps text-label-caps text-secondary-container">PDF / 5.1MB</p>
            </div>
            {/* Report 4 */}
            <div className="group cursor-pointer">
              <div className="bg-surface-container-low aspect-[1/1.41] p-8 mb-6 relative overflow-hidden text-primary">
                <div className="absolute inset-0 bg-secondary opacity-0 group-hover:opacity-10 transition-opacity"></div>
                <div className="h-full border border-primary/10 flex flex-col justify-between p-4">
                  <span className="font-label-caps text-[10px] text-primary">MARKET DATA // 102</span>
                  <div className="font-headline-md text-primary leading-tight">Quarterly Commerce Trends Q3</div>
                </div>
              </div>
              <p className="font-label-caps text-label-caps text-secondary-container">PDF / 1.4MB</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Subscription CTA */}
      <section ref={subscribeSectionRef} className="max-w-container-max mx-auto px-6 md:px-20 py-24 reveal-element transition-all duration-1000">
        <div className="grid grid-cols-12 gap-y-12">
          <div className="col-span-12 md:col-span-6">
            <h2 className="font-headline-lg text-headline-lg mb-8 leading-tight font-bold">
              Get Commerce Tech insights directly in your inbox.
            </h2>
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <label className="font-label-caps text-label-caps uppercase text-on-surface-variant mb-2 block">
                  Email Address
                </label>
                <input
                  className="w-full bg-transparent border-0 border-b border-primary p-0 pb-4 text-headline-md font-headline-md focus:ring-0 focus:border-secondary transition-editorial placeholder:text-surface-container-highest"
                  placeholder="email@company.com"
                  type="email"
                  required
                />
              </div>
              <button
                className="bg-primary text-on-primary px-10 py-5 font-button text-button uppercase tracking-widest hover-gold transition-editorial cursor-pointer"
                type="submit"
              >
                Subscribe
              </button>
            </form>
          </div>

          <div className="hidden md:col-span-5 md:col-start-8 md:flex items-center justify-center">
            <div className="w-full h-64 border border-primary relative flex flex-col justify-between p-6">
              <div className="font-label-caps text-label-caps text-secondary text-right">EST. 2018</div>
              <div className="flex items-center justify-center">
                <span className="material-symbols-outlined text-6xl text-primary font-light">mail</span>
              </div>
              <div className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                SILICON ROAD NEWSROOM
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
