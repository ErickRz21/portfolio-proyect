"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import anime from "animejs";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function Home() {
  // Scroll animation for "What I Do" section
  const introRef = useScrollAnimation({
    translateY: 50,
    duration: 1000,
    threshold: 0.2,
  });

  // Animate hero section on mount
  useEffect(() => {
    // Profile image - scale in
    anime({
      targets: ".profile-image",
      scale: [0.8, 1],
      opacity: [0, 1],
      duration: 1200,
      easing: "easeOutElastic(1, .6)",
    });

    // Heading - slide up
    anime({
      targets: ".hero-heading",
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 800,
      delay: 200,
      easing: "easeOutExpo",
    });

    // Description - slide up
    anime({
      targets: ".hero-description",
      translateY: [30, 0],
      opacity: [0, 1],
      duration: 800,
      delay: 400,
      easing: "easeOutExpo",
    });

    // Buttons - stagger fade in
    anime({
      targets: ".hero-button",
      translateY: [20, 0],
      opacity: [0, 1],
      delay: anime.stagger(100, { start: 600 }),
      duration: 600,
      easing: "easeOutCubic",
    });
  }, []);

  return (
    <>
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center px-5 lg:w-[60%]">
        {/* Hero Section */}
        <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* Left side - profile image */}
          <div className="flex justify-center">
            <div className="profile-image relative h-80 w-80 overflow-hidden rounded-full shadow-xl md:h-100 md:w-100">
              <Image
                src="/profile.jpg"
                alt="Profile photo"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right side - text & buttons */}
          <div className="flex flex-col justify-center space-y-4 text-left">
            <h1 className="hero-heading text-4xl font-bold dark:text-[#9992DD]">
              Hi, I'm Erick
            </h1>
            <p className="hero-description text-lg">
              A passionate software engineering graduate who loves building web
              apps and exploring AI-driven projects.
            </p>

            <div className="flex justify-center gap-2 lg:justify-start">
              <button className="hero-button btn-info">
                <Link href="/projects">View Projects</Link>
              </button>
              <button className="hero-button btn-info border border-[#141041] bg-transparent! text-black! hover:bg-[#1F1862]! hover:text-white! dark:border-[#9992DD] dark:text-white! dark:hover:bg-[#9992DD]!">
                <Link href="/about">About Me</Link>
              </button>
            </div>
          </div>
        </section>

        {/* Quick Intro */}
        <section ref={introRef} className="text-box mt-24">
          <h2 className="mb-4 text-2xl font-semibold">What I Do</h2>
          <p>
            I specialize in creating interactive web apps using modern tools
            like
            <span className="font-medium text-indigo-400">
              {" "}
              React, Next.js, and Tailwind CSS
            </span>
            . I’m also deeply interested in AI - building projects that blend
            creativity with intelligent automation.
          </p>
        </section>
      </main>
    </>
  );
}
