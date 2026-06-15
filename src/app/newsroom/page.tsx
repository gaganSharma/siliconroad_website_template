"use client";

import { useState, useEffect } from "react";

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

  const articles: Article[] = [
    {
      id: "art1",
      category: "MARKET INSIGHTS",
      readTime: "5 MIN READ",
      title: "The Psychology of Post-Purchase: Why Experience Trumps Product.",
      desc: "An exploration into how behavioral economics is reshaping the checkout experience for Gen Z consumers.",
      date: "DEC 05, 2024",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBx4LDVsnduTHTomUGxuv88ZLYCQXpJke3b9opnG0hCr2V_x_M5ZBaA5VGGUkcESY0xBW_hYppvojhsqzYRodvjhtsbsUbiYe4hONKdKiJjbjzPL3S4elmJnrJ7XBsWdWYYg3_K3JG_9sI0rXn1EsFXxbtGoWo0xY-Wig1wr3JNv54Ss-eFj9qUfcrlAuAmHwpmuHR8QGg69mCeZA5ngkpzzwBLMn5aKNcqoT3gC8Qei2b5XeSvGOzCemLkFSFEDlVFr5DvTGOmHy4o",
      alt: "Modern retail storefront design",
    },
    {
      id: "art2",
      category: "FOUNDER STORIES",
      readTime: "7 MIN READ",
      title: "Zero to Scale: Lessons from the Frontlines of Social Commerce.",
      desc: "Sarah Jenkins shares the brutal reality of scaling a cross-border logistics platform during a global crisis.",
      date: "NOV 18, 2024",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuGgYSqYkiGyjh8PyDiE4un0HlHFehmfGzZCO7Nr72BVYszl2o05bRglLKgaAIthGvLhHbjPoo45bUovQan-Or95lptDWl-kneltie3OdrUwjtweMlZlQOLd9cSbx4RfsqUXalmVYkW02G-LdITklKZML5jzkHCXNARDyq65pBZTyUTR66Qk0_bIEQvJ6aXIdP7xcOK86WM659oCZX9HSTxshbJtL1MwVi_g5FOzK_l32DLx6q1z7XFCfqjsbkzTqYKh_v-0YTvFp9",
      alt: "Founders talking in office",
    },
    {
      id: "art3",
      category: "INVESTMENT ANNOUNCEMENTS",
      readTime: "4 MIN READ",
      title: "Announcing Our Series B Lead in Neural-Cart AI.",
      desc: "The next evolution of predictive inventory management is here, and it's powered by autonomous neural networks.",
      date: "OCT 12, 2024",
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

  return (
    <main className="mt-32 min-h-screen bg-background">
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-6 md:px-20 mb-section-gap reveal-element transition-all duration-1000">
        <div className="mb-12">
          <p className="font-label-caps text-label-caps uppercase text-secondary mb-4">Newsroom</p>
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl max-w-4xl leading-none">
            Insights from the Future of Commerce.
          </h1>
        </div>

        {/* Featured Story & Latest Sidebar */}
        <div className="news-grid gap-gutter border-t border-primary pt-12">
          <div className="col-span-12 lg:col-span-8 group cursor-pointer">
            <div className="relative aspect-[16/9] overflow-hidden mb-8">
              <img
                alt="Commerce circuit board context"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-editorial duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAETt36imWZvHTnIercftAkuUAhbVVuSGvGJacT6sHs5dqpqshgYCAq74HzVFC6EMZuBXTc0TyLuhG5vt4DfDTIBNHYRZoOGmrMThY9kDZJOPETHuGsq-UI0yEgCqAaKwruHUlQwAOYHwT-FWQyVeMjIaaBOIb61W7B9sC8jXD78CFiVBg8ZYSNo6jQR0sX5gJBuQN3AEYXSWcxL4F0eEb5AJd_L6ld4kDvBbZwM1iJNYsIGn3gP3Mjc9uR9ge6EjN6wB-Dhnu761rm"
              />
              <div className="absolute top-6 left-6 bg-primary text-on-primary px-4 py-1 font-label-caps text-label-caps">
                FEATURED STORY
              </div>
            </div>
            <p className="font-label-caps text-label-caps mb-2 text-on-surface-variant font-bold">
              INVESTMENT ANNOUNCEMENTS — 8 MIN READ
            </p>
            <h2 className="font-headline-lg text-headline-lg mb-6 group-hover:underline decoration-1 underline-offset-8">
              The Disruption of Global Logistics: How Silicon Road is Backing the Next Multi-Billion Dollar Last-Mile Platform.
            </h2>
            <p className="font-body-lg text-body-lg max-w-2xl text-on-surface-variant">
              The traditional supply chain is fracturing. We sit down with the founders of LogiScale to discuss why the &apos;middle-mile&apos; is the most valuable real estate in the modern digital economy.
            </p>
          </div>

          {/* Sidebar */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-12 lg:border-l lg:border-primary lg:pl-12">
            <div className="group cursor-pointer">
              <p className="font-label-caps text-label-caps mb-2 text-secondary">LATEST</p>
              <h3 className="font-headline-md text-headline-md mb-2 group-hover:underline decoration-1 underline-offset-4">
                Why Omni-channel is Dead, and &apos;Unified Commerce&apos; is the New Standard.
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">4 min read</p>
            </div>
            <div className="hairline-t pt-8 group cursor-pointer">
              <p className="font-label-caps text-label-caps mb-2 text-secondary">LATEST</p>
              <h3 className="font-headline-md text-headline-md mb-2 group-hover:underline decoration-1 underline-offset-4">
                Silicon Road Welcomes New Venture Partner, Elena Rossi.
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">3 min read</p>
            </div>
            <div className="hairline-t pt-8 group cursor-pointer">
              <p className="font-label-caps text-label-caps mb-2 text-secondary">LATEST</p>
              <h3 className="font-headline-md text-headline-md mb-2 group-hover:underline decoration-1 underline-offset-4">
                Quarterly Recap: Q3 Portfolio Expansion and Key Exits.
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">12 min read</p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Grid (Journal) */}
      <section className="max-w-container-max mx-auto px-6 md:px-20 mb-section-gap reveal-element transition-all duration-1000">
        <div className="flex flex-col sm:flex-row items-baseline justify-between mb-12 border-b border-primary pb-4 gap-4">
          <h2 className="font-headline-lg text-headline-lg">Journal</h2>
          <div className="flex gap-8">
            {["ALL", "FOUNDER STORIES", "MARKET INSIGHTS"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`font-label-caps text-label-caps ${
                  filter === cat ? "text-secondary border-b border-secondary" : "text-on-surface-variant hover:text-primary"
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
              <h4 className="font-headline-md text-headline-md mb-4 leading-tight">{art.title}</h4>
              <p className="font-body-md text-body-md text-on-surface-variant mb-4">{art.desc}</p>
              <span className="font-button text-button uppercase tracking-widest border-b border-primary">
                Read Article
              </span>
            </article>
          ))}
        </div>
      </section>

      {/* Premium Downloads */}
      <section className="bg-primary text-on-primary py-section-gap reveal-element transition-all duration-1000">
        <div className="max-w-container-max mx-auto px-6 md:px-20">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <p className="font-label-caps text-label-caps text-secondary-container mb-4">PREMIUM DOWNLOADS</p>
              <h2 className="font-display-xl text-headline-lg lg:text-display-xl leading-none">
                The 2024 Commerce State of the Union.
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

      {/* Subscription CTA */}
      <section className="max-w-container-max mx-auto px-6 md:px-20 py-section-gap reveal-element transition-all duration-1000">
        <div className="grid grid-cols-12 gap-y-12">
          <div className="col-span-12 md:col-span-6">
            <h2 className="font-headline-lg text-headline-lg mb-8 leading-tight">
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
