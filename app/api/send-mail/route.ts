import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

type SendMailBody = {
  userId: string;
  subject: string;
  text: string;
  name: string;
};

export async function POST(req: NextRequest) {
  try {
    const body: SendMailBody = await req.json();
    const {name, userId, subject, text } = body;

    if (!userId || !subject || !text ) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_PASS,
        },
    });

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to : process.env.SEND_MAIL_TO,
      cc: userId,
      subject: `Hi i'm ${name}, ${subject}`,
      text,
    });

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Mail error:", error);

    return NextResponse.json(
      { message: "Failed to send email" },
      { status: 500 }
    );
  }
}
