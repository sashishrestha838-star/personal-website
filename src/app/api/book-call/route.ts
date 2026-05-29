import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

type BookingPayload = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  budget?: string;
  goal?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingPayload;
    const name = body.name?.trim();
    const email = body.email?.trim();
    const company = body.company?.trim();
    const phone = body.phone?.trim();
    const budget = body.budget?.trim();
    const goal = body.goal?.trim();

    if (!name || !email || !company || !phone || !budget || !goal) {
      return NextResponse.json(
        { message: "Please fill out every field before submitting." },
        { status: 400 },
      );
    }

    const gmailUser = process.env.GMAIL_USER ?? "sashishrestha838@gmail.com";
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;

    if (!gmailAppPassword) {
      return NextResponse.json(
        {
          message:
            "Email is not configured yet. Add GMAIL_APP_PASSWORD to .env.local to send form submissions to Gmail.",
        },
        { status: 500 },
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    await transporter.sendMail({
      from: `"${name}" <${gmailUser}>`,
      to: gmailUser,
      replyTo: email,
      subject: `New strategy call request from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        `Phone: ${phone}`,
        `Budget: ${budget}`,
        "",
        "Goal:",
        goal,
      ].join("\n"),
      html: `
        <h2>New strategy call request</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Budget:</strong> ${budget}</p>
        <p><strong>Goal:</strong></p>
        <p>${goal.replace(/\n/g, "<br />")}</p>
      `,
    });

    return NextResponse.json({
      message: "Your strategy call request has been sent successfully.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error ? error.message : "Failed to submit the form.",
      },
      { status: 500 },
    );
  }
}
