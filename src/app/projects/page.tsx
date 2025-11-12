"use client";

import Image from "next/image";

export default function Projects() {
  const projects = [
    {
      title: "Weather App",
      description:
        "A React + OpenWeather API app showing real-time weather updates with location-based search.",
      image: "/weatherApp.jpg",
      tech: ["React", "Vite", "Tailwind CSS"],
      github: "https://github.com/ErickRz21/weatherAPI",
      demo: "https://weatherarc.netlify.app/",
    },
    {
      title: "Pokedex App",
      description:
        "It allows users to browse, search, and view detailed information about Pokémon, fetched directly from the PokéAPI.",
      image: "/poke.jpg",
      tech: ["Next.js", "TypeScript", "API"],
      github: "https://github.com/ErickRz21/poke-api",
      demo: "https://poke-api-topaz.vercel.app/",
    },
    {
      title: "Movie Searcher",
      description:
        "Web page made in plain html and css to browse detailed information about movies.",
      image: "/movieSearch.jpg",
      tech: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/ErickRz21/BuscadorPeliculas",
      demo: "https://moviesearchys.netlify.app/",
    },
  ];

  return (
    <>
      <main>
        <h1 className="mb-12 text-center text-4xl font-bold">My Projects</h1>

        <div className="grid gap-2 sm:grid-cols-1 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              onClick={() => window.open(project.demo, "_blank")}
              className="flex cursor-pointer flex-col rounded-4xl bg-[#ECEDE8] p-5 duration-200 hover:shadow-xl dark:bg-indigo-950 dark:shadow-neutral-800"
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
                    rel="noopener noreferrer"
                    className="btn-info"
                    onClick={(e) => e.stopPropagation()} // prevents parent click
                  >
                    GitHub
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
