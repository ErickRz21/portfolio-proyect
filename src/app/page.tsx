import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="flex flex-col items-center justify-center min-h-screen container mx-auto px-5 lg:w-[60%]">
        {/* Hero Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 items-center gap-10">
          {/* Left side - profile image */}
          <div className="flex justify-center">
            <div className="relative w-100 h-100 rounded-full overflow-hidden shadow-lg">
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
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
              Hi, I’m Erick
            </h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg">
              A passionate software engineering graduate who loves building web
              apps and exploring AI-driven projects.
            </p>

            <div className="flex gap-4">
              <button className="px-5 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition">
                View Projects
              </button>
              <button className="px-5 py-2 border border-red-700 text-red-700 rounded-lg hover:bg-red-700 hover:text-white transition">
                Contact Me
              </button>
            </div>
          </div>
        </section>

        {/* Quick Intro */}
        <section className="mt-24 text-gray-700 dark:text-gray-300 max-w-4xl mx-auto bg-neutral-900 p-8 rounded-4xl">
          <h2 className="text-2xl font-semibold mb-4">What I Do</h2>
          <p>
            I specialize in creating interactive web apps using modern tools
            like
            <span className="text-blue-500 font-medium">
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
