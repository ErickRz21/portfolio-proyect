import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Weather App",
      description:
        "A React + OpenWeather API app showing real-time weather updates with location-based search.",
      image: "/profile.jpg",
      tech: ["React", "Vite", "Tailwind CSS"],
      github: "https://github.com/yourusername/weather-app",
      demo: "https://weatherarc.netlify.app/",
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
      <main>
        <h1 className="mb-12 text-center text-4xl font-bold">My Projects</h1>

        <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <a
              href={project.demo} /* <-- USA LA VARIABLE */
              key={index} /* <-- El key va en el elemento raíz */
              target="_blank"
              rel="noopener noreferrer"
            >
              <div
                key={index}
                className="flex flex-col rounded-4xl bg-[#ECEDE8] p-5 duration-200 hover:shadow-xl dark:bg-indigo-950 dark:shadow-neutral-800"
              >
                <div className="relative h-80 w-full overflow-hidden rounded-3xl">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <h2 className="mt-4 text-xl font-semibold">{project.title}</h2>
                <p className="my-2 flex-grow">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-[#9992DD] px-3 py-1 text-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex gap-x-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      className="btn-info"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </a>
          ))}
        </div>
      </main>
    </>
  );
}
