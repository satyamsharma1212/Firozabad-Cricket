"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Trophy } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import JoinNowModal from "@/src/components/common/JoinNowModal";
const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "#about" },
  { name: "Programs", href: "#programs" },
  { name: "Facilities", href: "#facilities" },
  { name: "Coaches", href: "#coaches" },
  { name: "Gallery", href: "#gallery" },
  { name: "Testimonials", href: "#testimonials" },
  { name: "Achievements", href: "#achievements" },
//   { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "border-b border-white/10 bg-slate-950/80 shadow-xl backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="rounded-full bg-amber-500 p-2">
              <Trophy className="h-6 w-6 text-black" />
            </div>

            <div>
              <h2 className="text-xl font-bold">
                Firozabad Cricket
              </h2>

              <p className="text-xs text-gray-400">
                Future Champions
              </p>
            </div>
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden items-center gap-8 lg:flex">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="relative text-sm font-medium text-white transition hover:text-amber-400 after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-amber-400 after:transition-all hover:after:w-full"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Join Button */}

          <div className="hidden lg:block">
            <button
              onClick={() => setOpen(true)}
              className="rounded-full bg-amber-500 px-6 py-3 font-semibold text-black transition duration-300 hover:scale-105 hover:bg-amber-400"
            >
              Join Now
            </button>
          </div>

          {/* Mobile Menu Button */}

          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="lg:hidden"
          >
            {mobileMenu ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}

        <AnimatePresence>
          {mobileMenu && (
            <motion.div
              initial={{ opacity: 0, x: 250 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 250 }}
              transition={{ duration: 0.3 }}
              className="absolute right-0 top-20 h-screen w-72 border-l border-white/10 bg-slate-950 p-8"
            >
              <div className="flex flex-col gap-7">
                {navLinks.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenu(false)}
                    className="text-lg font-medium transition hover:text-amber-400"
                  >
                    {item.name}
                  </Link>
                ))}

                <button
                  onClick={() => {
                    setMobileMenu(false);
                    setOpen(true);
                  }}
                  className="mt-6 rounded-full bg-amber-500 py-3 font-semibold text-black transition hover:bg-amber-400"
                >
                  Join Academy
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Join Modal */}

      <JoinNowModal
        open={open}
        setOpen={setOpen}
      />
    </>
  );
}