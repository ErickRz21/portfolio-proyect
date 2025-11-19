import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { userId, title, description, imageUrl, demoUrl, repoUrl } =
    await req.json();

  const project = await prisma.project.create({
    data: {
      title,
      description,
      imageUrl,
      demoUrl,
      repoUrl,
      userId,
    },
  });

  return Response.json(project);
}
