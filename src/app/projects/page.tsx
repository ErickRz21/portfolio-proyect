import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Weather App",
      description:
        "A React + OpenWeather API app showing real-time weather updates with location-based search.",
      image: "/images/projects/weather.png",
      tech: ["React", "Vite", "Tailwind CSS"],
      github: "https://github.com/yourusername/weather-app",
      demo: "https://weather-app-demo.netlify.app",
    },
    {
      title: "AI Face Recognition",
      description:
        "Python + OpenCV project detecting and recognizing faces using Haar cascades and deep learning.",
      image: "/images/projects/face-recognition.png",
      tech: ["Python", "OpenCV", "AI"],
      github: "https://github.com/yourusername/face-recognition",
    },
    {
      title: "Portfolio Website",
      description:
        "Personal portfolio built with Next.js and Tailwind, showcasing projects and skills.",
      image: "/images/projects/portfolio.png",
      tech: ["Next.js", "Tailwind CSS", "TypeScript"],
      github: "https://github.com/yourusername/portfolio",
      demo: "https://yourportfolio.netlify.app",
    },
  ];

  return (
    <>
      <main className="container mx-auto px-5 md:w-[80%] py-20">
        <h1 className="text-4xl font-bold text-center mb-12">My Projects</h1>

        <div className="grid gap-5 md:gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white dark:bg-neutral-800 rounded-xl shadow hover:shadow-xl transition p-5 flex flex-col"
            >
              <div className="relative w-full h-48 rounded-lg overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              <h2 className="text-xl font-semibold mt-4">{project.title}</h2>
              <p className="text-gray-600 dark:text-gray-300 mt-2 flex-grow">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-sm bg-red-700 text-white px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    className="px-4 py-2 bg-neutral-900 text-white rounded hover:bg-neutral-700 transition"
                  >
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    className="px-4 py-2 border border-neutral-900 dark:border-white rounded hover:bg-neutral-900 hover:text-white transition"
                  >
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
