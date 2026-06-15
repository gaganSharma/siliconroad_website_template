"use client";

import { useState, useEffect } from "react";

interface TeamMember {
  name: string;
  role: string;
  category: "partners" | "investment" | "ops" | "advisors";
  imgUrl: string;
  alt: string;
}

export default function Team() {
  const [filter, setFilter] = useState("all");

  const teamMembers: TeamMember[] = [
    {
      name: "James Holloway",
      role: "Principal, Investment",
      category: "investment",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDuoQPe5D4mBooIVujghMLsdoRCqwEALk6sBblasWJb4mateF2og12H61vJRbYCBkLhVDMSFfWzQamg8l7yzUj7IM5vcOQG7h_pUgWFkNFTqSMc6823XYZzc9hVme_excXWX2rLnS_B2641cWYKkkEosOru1cgwQc1i4NfQc7EDMfm7az-FcAtF9bZxc_SE4HP6IU2PH6_XBOoXNhDo_CX_G7quqfJQZdsoqEQ6Hk7G1Gvyi93BwzfYJ92lnli-ZjkUoc4w8u2l1j36",
      alt: "Investment Lead James Holloway",
    },
    {
      name: "Sarah Thorne",
      role: "Director of Operations",
      category: "ops",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCNDmTX4Ywtp8SX4BY4DImuNn5VI2rxuiM_zY8JkS8ERsr3LtKWlmJQ-z5n5BTJVD9piUcZPSVQAlbmZmT2RcKfNjB-x9GKyAJiUFAdIc9apVEznedTNBpwY9AVavKY1XduJKiJQ8sdCK9sUsx353u0YF_WRIN9fP5jN0H2Z2Zk32NYtZU_l0H7HK0m8JagUqctk_cdbIsUlsxAQp9e-gh6oCEDfB3Qa_F2Kb6_hp1WXzR5rN3ZEuw4J6poT4WqbunV6Xywi-Y1DF7a",
      alt: "Operations Director Sarah Thorne",
    },
    {
      name: "Robert Vance",
      role: "Strategic Advisor",
      category: "advisors",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_CGKNz3np80m6RdzhXfzRVDE87M_K3v8pQ9W38-SmkWfzPupEhw7vURnBAamgUImCCzRyAPkLrGEwM5mL4CwiB7zGy6nGcdWHPJw-FrGWgIqms7g2CXapQakJNe315q6DfnPAuolVj-QI58jAU8nDWmlDqgEoSg9kStkX868NoDMGtjMvntBdxgZMW1pGsfzoDsbhO9f233FYZRsba8R6YDFSdqcHILsi--GI_J-M0UMjUIEl-nyThfzNck6pTgsscBWrAXb77XxN",
      alt: "Board Advisor Robert Vance",
    },
    {
      name: "Lila Rodriguez",
      role: "Associate",
      category: "investment",
      imgUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBQ7CzXVRX9YNTN6TD8f_oeQVCZK0m1bdjItCpDLrLrkfunosOZ8hVqOaAMUuFPHoCMZog6GsdbLGaxuRTEAQznG9DN2qzvOGC_1kHAISdfZ_kO_qJIc-vaDzMRfTFdoF9ZM1LciyAhj3Y3pA4Wcpmu6o8fuWNJXOjOUjM4CkBNBT7wM8s8TqNiaVE0vcT0mlbfToNaCpujS7NlciQEjx3Z9se4cNlW5evMIC9BCPI8f7ClmfIkuqz8xzKR3uWz2dpj0sqsoSx5Ivc-",
      alt: "Associate Lila Rodriguez",
    },
  ];

  const filteredTeam =
    filter === "all"
      ? teamMembers
      : teamMembers.filter((member) => member.category === filter);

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
    <main className="mt-24 min-h-screen bg-background">
      {/* Hero Section */}
      <section className="px-6 md:px-20 py-24 md:py-section-gap max-w-container-max mx-auto grid grid-cols-12 gap-gutter reveal-on-scroll">
        <div className="col-span-12 md:col-span-8">
          <h1 className="font-display-xl text-display-xl-mobile md:text-display-xl mb-8">
            Built by Operators.
            <br />
            Backing Builders.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            Deep expertise across venture capital, retail, commerce, and technology. We don&apos;t just fund companies; we help scale them using decades of institutional knowledge and hands-on operational leadership.
          </p>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="px-6 md:px-20 py-12 max-w-container-max mx-auto reveal-on-scroll">
        <div className="border-t border-primary mb-12"></div>
        <h2 className="font-label-caps text-label-caps uppercase mb-16">Leadership</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Partner 1 */}
          <div className="flex flex-col gap-8 items-center">
            <div className="aspect-[4/5] bg-surface-container overflow-hidden group relative max-w-[67%] mx-auto md:mx-0">
              <img
                alt="Managing Partner"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB6G5_XKeIqi6cxHeIiep7iic5R5MAmuONbvnuu_iw8UniUPvh6esKloRlajTwlu1PRqqrHg9s0ENXZdtXDUxwxmKmSBUd3ucMmBbfGs8l1Mw2cDAKl9dCLGvceDvD8pKijj7aMITKBDYr3lrZXOu06X0_KoZ8J71aGJA_MtT0PdoJZQwlczEWrh993TEo-14g71ogMiYFEl4vBmL5U94GuxrZdqDWZ-OvJvDj1EXbumy_B2y4VU5Po_rrkKvp2yh9SmwUFMZFpzoAR"
              />
            </div>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-4">
                <h3 className="font-headline-md text-headline-md leading-tight">Marcus V. Sterling</h3>
                <p className="font-label-caps text-label-caps text-secondary uppercase mt-2">Managing Partner</p>
              </div>
              <div className="col-span-12 md:col-span-8">
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 italic">
                  &quot;We look for the relentless. The founders who see the future of commerce before the market does.&quot;
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  Previously VP of Growth at a Global 500 retailer. Marcus led three exits in the commerce-tech space totaling over $2B in enterprise value.
                </p>
                <a
                  className="inline-flex items-center gap-2 font-button text-button uppercase tracking-widest hover:text-secondary transition-colors"
                  href="#"
                >
                  <span className="material-symbols-outlined text-[18px]">share</span>
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>

          {/* Partner 2 */}
          <div className="flex flex-col gap-8 items-center">
            <div className="aspect-[4/5] bg-surface-container overflow-hidden group relative max-w-[67%] mx-auto md:mx-0">
              <img
                alt="General Partner"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAq1TyHogXhFJNwwIHckTsEBlcakGSAfdguctA8aCgx9rBFr6no3SMmpn-nyx-V4p9y1Mc_xErj333_VC0AXyOoV_qrxa-o0DodgLyk7jAaCtWnCr9KpUal43IQu37k31yLBiygRzAbn4wBQ2r-Sxh-tOZ03RWoVxy7TkGSyOiNJceh-4YDLXdgqeTkOHnDvgKnZmO3JpgpTDb11mnR-YjbL_LkcWIm7s2nIA9RsY_P1abbvOl8_RDodmwXp7fYBdpZTN_A_URa_YUe"
              />
            </div>
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-12 md:col-span-4">
                <h3 className="font-headline-md text-headline-md leading-tight">Elena Chen</h3>
                <p className="font-label-caps text-label-caps text-secondary uppercase mt-2">General Partner</p>
              </div>
              <div className="col-span-12 md:col-span-8">
                <p className="font-body-md text-body-md text-on-surface-variant mb-6 italic">
                  &quot;Technology in retail is no longer an option—it is the foundation of survival.&quot;
                </p>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">
                  Former Head of Product at leading e-commerce platform. Elena focuses on logistics infrastructure and AI-driven consumer insights.
                </p>
                <a
                  className="inline-flex items-center gap-2 font-button text-button uppercase tracking-widest hover:text-secondary transition-colors"
                  href="#"
                >
                  <span className="material-symbols-outlined text-[18px]">share</span>
                  LinkedIn Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline Section */}
      <section className="bg-tertiary text-on-tertiary py-section-gap reveal-on-scroll">
        <div className="px-6 md:px-20 max-w-container-max mx-auto">
          <div className="grid grid-cols-12 gap-gutter items-center">
            <div className="col-span-12 md:col-span-4 mb-12 md:mb-0">
              <h2 className="font-label-caps text-label-caps uppercase text-secondary-fixed mb-8">Ecosystem DNA</h2>
              <h3 className="font-display-xl text-headline-lg md:text-headline-lg leading-tight mb-8">
                Decades of collective operator experience.
              </h3>
            </div>
            <div className="col-span-12 md:col-span-8">
              <div className="space-y-12">
                {/* Timeline Item 1 */}
                <div className="border-l border-on-tertiary-container pl-12 relative">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 bg-secondary-fixed"></div>
                  <div className="font-label-caps text-label-caps text-on-tertiary-container uppercase mb-2">1998 - 2010</div>
                  <h4 className="font-headline-md text-headline-md mb-4">Retail Foundations</h4>
                  <p className="font-body-md text-on-tertiary-container max-w-xl">
                    Our team held senior leadership roles at Fortune 500 retailers, managing multi-billion dollar P&Ls and global supply chains.
                  </p>
                </div>
                {/* Timeline Item 2 */}
                <div className="border-l border-on-tertiary-container pl-12 relative">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 bg-secondary-fixed"></div>
                  <div className="font-label-caps text-label-caps text-on-tertiary-container uppercase mb-2">2011 - 2019</div>
                  <h4 className="font-headline-md text-headline-md mb-4">The Tech Pivot</h4>
                  <p className="font-body-md text-on-tertiary-container max-w-xl">
                    Early stage investing and founding roles in the first wave of Direct-to-Consumer and SaaS retail infrastructure.
                  </p>
                </div>
                {/* Timeline Item 3 */}
                <div className="border-l border-on-tertiary-container pl-12 relative">
                  <div className="absolute -left-1.5 top-0 w-3 h-3 bg-secondary-fixed"></div>
                  <div className="font-label-caps text-label-caps text-on-tertiary-container uppercase mb-2">2020 - Present</div>
                  <h4 className="font-headline-md text-headline-md mb-4">Silicon Road Ventures</h4>
                  <p className="font-body-md text-on-tertiary-container max-w-xl">
                    Consolidating operator knowledge to back the next generation of commerce-tech pioneers globally.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Team Grid */}
      <section className="px-6 md:px-20 py-section-gap max-w-container-max mx-auto reveal-on-scroll" id="team-grid">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="font-label-caps text-label-caps uppercase mb-4">The Wider Team</h2>
            <h3 className="font-headline-lg text-headline-lg">Experts in every vertical.</h3>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-4 font-button text-button uppercase tracking-widest">
            {["all", "partners", "investment", "advisors", "ops"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`pb-1 hover:text-secondary transition-all ${filter === cat ? "border-b-2 border-secondary text-secondary" : "text-primary"
                  }`}
              >
                {cat === "ops" ? "Operations" : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter" id="team-container">
          {filteredTeam.map((member, i) => (
            <div key={i} className="team-card group cursor-pointer reveal-on-scroll max-w-[67%] mx-auto text-center">
              <div className="aspect-square bg-surface-container overflow-hidden mb-6">
                <img
                  alt={member.alt}
                  className="w-full h-full object-cover grayscale group-hover:scale-105 transition-all duration-500"
                  src={member.imgUrl}
                />
              </div>
              <h4 className="font-button text-button font-bold uppercase mb-1">{member.name}</h4>
              <p className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="px-6 md:px-20 py-section-gap bg-surface-container-low reveal-on-scroll">
        <div className="max-w-container-max mx-auto grid grid-cols-12 gap-gutter items-center">
          <div className="col-span-12 md:col-span-5">
            <img
              alt="Studio Space"
              className="w-full grayscale border border-primary max-w-[67%] mx-auto md:mx-0"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNcG_5N9PEl-C2O-eZMZm-e9pzApOg7WqZH0THa6gRwjwG6vfXmnqel4FlZ7o8lQDL9uhVe0PnLWWDjHPfNeT8Y3WcN_XZCNW4Y2w9JbAz6BikC6AJ4Ji2zA3IyKKg4wnWKSB_9pRq_G_Fe1SZsolg3Y6R-f3SOki51LFHUOe_qAjPeqISpc42HsjvtXr27McxgHn4v9fWI9dWLcnMX-J_KIvWrG3jgIOQL8UJf4Os8wmAqbB3oFbjRifDKUe1nat2RfC9AKfGRAFY"
            />
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7 mt-12 md:mt-0">
            <span className="material-symbols-outlined text-[64px] text-secondary mb-8 font-light">format_quote</span>
            <h3 className="font-display-xl text-headline-lg italic font-normal text-on-surface leading-tight mb-8">
              &quot;We believe the best partners are those who have walked the same road as the founders they back. Empathy is our greatest investment tool.&quot;
            </h3>
            <p className="font-label-caps text-label-caps uppercase text-primary font-bold">
              — Silicon Road Leadership Philosophy
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="px-6 md:px-20 py-section-gap max-w-container-max mx-auto text-center reveal-on-scroll">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-display-xl text-headline-lg md:text-display-xl-mobile mb-12">
            Building something transformational?
          </h2>
          <button className="bg-primary text-on-primary px-12 py-5 font-button text-button uppercase tracking-widest hover:bg-secondary-container hover:text-on-secondary-container transition-all cursor-pointer magnetic-button">
            Contact Team
          </button>
        </div>
      </section>
    </main>
  );
}
