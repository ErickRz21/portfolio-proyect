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
      pathname === path ? "bg-red-800/60 text-white" : "hover:text-white"
    }`;

  return (
    <nav className="sticky top-0 flex justify-center z-40">
      <section
        className={`flex justify-center m-5 p-2 w-[100%] lg:w-[26%] 2xl:w-[20%] text-black dark:text-neutral-300 rounded-full transition-all duration-500
        ${
          scrolled
            ? "bg-neutral-200 dark:bg-neutral-800/60 backdrop-blur-sm"
            : "bg-transparent backdrop-blur-none"
        }`}
      >
        <ul className="flex gap-x-4 text-base font-semibold">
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
