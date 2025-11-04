import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { name, email, details } = await req.json();

    console.log("New contact message:", { name, email, details });

    // 💡 Example: send email using Nodemailer, Resend, or store in DB
    // await sendEmail(name, email, details);

    return NextResponse.json({ message: "Message received!" }, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
