import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <main className="container mx-auto flex min-h-screen flex-col items-center justify-center px-5 lg:w-[60%]">
        {/* Hero Section */}
        <section className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* Left side - profile image */}
          <div className="flex justify-center">
            <div className="relative h-80 w-80 overflow-hidden rounded-full md:h-100 md:w-100">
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
            <h1 className="text-4xl font-bold dark:text-[#9992DD]">
              Hi, I’m Erick
            </h1>
            <p className="text-lg">
              A passionate software engineering graduate who loves building web
              apps and exploring AI-driven projects.
            </p>

            <div className="flex gap-4">
              <button className="btn-info">
                <Link href="/projects">
                  View Projects
                </Link>
              </button>
              <button className="btn-info text border border-[#141041] bg-transparent! text-black! hover:bg-[#1F1862]! hover:text-white! dark:border-[#9992DD] dark:text-white! dark:hover:bg-[#9992DD]!">
                Contact Me
              </button>
            </div>
          </div>
        </section>

        {/* Quick Intro */}
        <section className="mx-auto mt-24 max-w-4xl rounded-4xl bg-[#ECEDE8] p-8 dark:bg-indigo-950">
          <h2 className="mb-4 text-2xl font-semibold">What I Do</h2>
          <p>
            I specialize in creating interactive web apps using modern tools
            like
            <span className="font-medium text-blue-500">
              {" "}
              React, Next.js, and Tailwind CSS
            </span>
            . I’m also deeply interested in AI — building projects that blend
            creativity with intelligent automation.
          </p>
        </section>
      </main>
    </>
  );
}
