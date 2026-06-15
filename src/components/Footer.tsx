"use client";

import Link from "next/link";

export default function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter form submit stub
  };

  return (
    <footer className="bg-tertiary dark:bg-tertiary-container text-on-tertiary dark:text-on-tertiary-container w-full">
      <div className="grid grid-cols-12 gap-gutter px-6 md:px-20 py-section-gap max-w-container-max mx-auto">
        {/* Brand Column */}
        <div className="col-span-12 lg:col-span-4 mb-16 lg:mb-0">
          <Link href="/" className="font-display-xl text-headline-md font-bold text-on-tertiary block mb-8 hover:opacity-80 transition-opacity">
            SILICON ROAD
          </Link>
          <p className="font-body-md text-body-md max-w-xs opacity-70">
            Empowering the architects of future commerce through capital, connection, and deep industry conviction.
          </p>
        </div>

        {/* Locations Column */}
        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <h4 className="font-label-caps text-label-caps text-secondary-fixed mb-8 uppercase tracking-widest">LOCATIONS</h4>
          <ul className="space-y-4 font-body-md">
            <li>
              <span className="opacity-70 hover:opacity-100 transition-opacity cursor-default">London</span>
            </li>
            <li>
              <span className="opacity-70 hover:opacity-100 transition-opacity cursor-default">NYC</span>
            </li>
            <li>
              <span className="opacity-70 hover:opacity-100 transition-opacity cursor-default">Singapore</span>
            </li>
          </ul>
        </div>

        {/* Pages Column */}
        <div className="col-span-6 md:col-span-3 lg:col-span-2">
          <h4 className="font-label-caps text-label-caps text-secondary-fixed mb-8 uppercase tracking-widest">PAGES</h4>
          <ul className="space-y-4 font-body-md">
            <li>
              <Link href="/portfolio" className="opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="/team" className="opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all">
                Team
              </Link>
            </li>
            <li>
              <Link href="/newsroom" className="opacity-70 hover:opacity-100 hover:text-secondary-fixed transition-all">
                Newsroom
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="col-span-12 md:col-span-6 lg:col-span-4 mt-16 lg:mt-0">
          <h4 className="font-label-caps text-label-caps text-secondary-fixed mb-8 uppercase tracking-widest">NEWSLETTER</h4>
          <form onSubmit={handleSubscribe} className="relative group">
            <input
              className="w-full bg-transparent border-b border-on-tertiary-container/30 py-4 focus:outline-none focus:border-secondary-container transition-colors placeholder:text-on-tertiary-container/50 text-on-tertiary"
              placeholder="Email Address"
              type="email"
              required
            />
            <button
              className="absolute right-0 bottom-4 material-symbols-outlined text-on-tertiary hover:text-secondary-fixed transition-colors"
              type="submit"
            >
              east
            </button>
          </form>
        </div>

        {/* Footer Bottom */}
        <div className="col-span-12 pt-16 border-t border-on-tertiary-container/20 flex flex-col md:flex-row justify-between gap-6">
          <p className="font-body-md text-body-md opacity-50">
            © {new Date().getFullYear()} Silicon Road Ventures. All Rights Reserved.
          </p>
          <div className="flex gap-8 font-body-md">
            <a href="#" className="opacity-50 hover:opacity-100 hover:text-secondary-fixed transition-all">
              Privacy Policy
            </a>
            <a href="#" className="opacity-50 hover:opacity-100 hover:text-secondary-fixed transition-all">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
