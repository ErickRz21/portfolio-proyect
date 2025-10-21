// components/Navbar.tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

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

  const linkStyle = (path: string) =>
    `px-3 py-2 rounded-full transition-colors duration-300 ${
      pathname === path
        ? "bg-white/60 dark:bg-[#231C73]/60 backdrop-blur-sm"
        : ""
    }`;

  return (
    <nav className="sticky top-0 z-40 flex justify-center">
      <section
        className={`m-5 flex w-[82%] justify-center rounded-full p-2 transition-all duration-500 lg:w-[26%] 2xl:w-[20%] ${
          scrolled
            ? "bg-[#ECEDE8]/80 backdrop-blur-2xl dark:bg-[#191452]/80"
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
