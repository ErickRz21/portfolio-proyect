"use client";

import { useScrollAnimation } from "@/hooks/useScrollAnimation";

export default function About() {
  const section1Ref = useScrollAnimation<HTMLElement>({
    translateX: -50,
    translateY: 0,
    duration: 800,
  });

  const section2Ref = useScrollAnimation<HTMLElement>({
    translateX: 50,
    translateY: 0,
    duration: 800,
  });

  return (
    <>
      <main>
        <h1 className="mb-12 text-center text-4xl font-bold">About Me</h1>
        <section
          ref={section1Ref}
          className="mx-auto max-w-4xl rounded-4xl bg-[#ECEDE8] p-8 dark:bg-indigo-950"
        >
          <p>
            I hold a bachelor's degree in Software Engineering, where I
            developed a strong foundation in designing and building innovative
            software solutions. Passionate about solving complex problems, I
            specialize in web development and AI technologies, continuously
            expanding my skills to stay at the forefront of industry trends. I
            enjoy collaborating on projects that make an impact and bring
            creative ideas to life through code.
          </p>
        </section>
        <section
          ref={section2Ref}
          className="mx-auto my-4 max-w-4xl rounded-4xl bg-[#ECEDE8] p-8 dark:bg-indigo-950"
        >
          <p>
            Beyond my professional pursuits, I am deeply fascinated by emerging
            technologies and their potential to shape the future. I enjoy
            exploring artificial intelligence, cloud computing, and open-source
            projects. In my free time, I like contributing to coding
            communities, learning new programming languages, and experimenting
            with innovative frameworks to enhance my skills.
          </p>
        </section>
      </main>
    </>
  );
}
