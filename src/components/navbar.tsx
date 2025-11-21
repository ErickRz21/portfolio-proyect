// components/Navbar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import anime from "animejs";

const Navbar = () => {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // show color after 50px scroll
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Animate nav links on mount
  useEffect(() => {
    anime({
      targets: ".nav-link",
      opacity: [0, 1],
      translateY: [-10, 0],
      delay: anime.stagger(80),
      duration: 600,
      easing: "easeOutCubic",
    });
  }, []);

  const linkStyle = (path: string) =>
    `nav-link px-3 py-2 rounded-full transition-all duration-300 hover:scale-105 ${
      pathname === path
        ? "bg-white/60 dark:bg-[#231C73]/60 backdrop-blur-sm"
        : ""
    }`;

  return (
    <nav className="sticky top-0 z-40 flex justify-center">
      <section
        className={`m-5 flex w-[82%] justify-center rounded-full p-2 transition-all duration-500 lg:w-[26%] 2xl:w-[20%] ${
          scrolled
            ? "bg-[#ECEDE8]/80 backdrop-blur-sm dark:bg-[#191452]/80"
            : "bg-transparent backdrop-blur-none"
        }`}
      >
        <ul className="flex gap-x-1 text-base font-semibold md:gap-x-4">
          <Link href="/" className={linkStyle("/")}>
            Home
          </Link>
          <Link href="/about" className={linkStyle("/about")}>
            About
          </Link>
          <Link href="/projects" className={linkStyle("/projects")}>
            Projects
          </Link>
          <Link href="/contact" className={linkStyle("/contact")}>
            Contact
          </Link>
        </ul>
      </section>
    </nav>
  );
};

export default Navbar;
