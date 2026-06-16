"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Portfolio", href: "/portfolio" },
    { name: "Team", href: "/team" },
    { name: "Newsroom", href: "/newsroom" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-primary/10">
      <div className="flex justify-between items-center px-6 md:px-20 py-4 max-w-container-max mx-auto h-20">
        <Link
          href="/"
          className="flex items-center gap-3 font-display-xl text-headline-md font-bold tracking-tighter text-primary hover:opacity-85 transition-opacity"
        >
          <Image src="/logo-transparent.png" alt="Silicon Road" width={300} height={140} />
          {/* <span>SILICON ROAD</span> */}
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`font-button text-button uppercase tracking-widest pb-1 transition-all duration-300 ${isActive
                  ? "text-secondary border-b-2 border-secondary"
                  : "text-primary hover:text-secondary"
                  }`}
              >
                {link.name}
              </Link>
            );
          })}
          <button className="magnetic-button bg-primary text-on-primary px-8 py-3 font-button text-button uppercase tracking-widest cursor-pointer active:opacity-70 hover:bg-secondary-container hover:text-on-secondary-container transition-all duration-300">
            Pitch Us
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-3xl">
            {isOpen ? "close" : "menu"}
          </span>
        </button>
      </div>

      {/* Mobile Links Panel */}
      {isOpen && (
        <div className="md:hidden bg-background border-b border-primary/10 px-6 py-6 flex flex-col gap-6 font-button text-button uppercase tracking-widest">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`py-2 ${isActive ? "text-secondary font-bold" : "text-primary"
                  }`}
              >
                {navLinks.find((l) => l.name === link.name)?.name}
              </Link>
            );
          })}
          <button
            onClick={() => setIsOpen(false)}
            className="w-full bg-primary text-on-primary py-4 font-button text-button uppercase tracking-widest cursor-pointer"
          >
            Pitch Us
          </button>
        </div>
      )}
    </nav>
  );
}
