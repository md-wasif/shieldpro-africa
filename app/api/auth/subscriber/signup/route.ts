import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import connectToDatabase from "@/lib/db";
import Subscriber from "@/lib/models/Subscriber";
import { subscriberSignUpSchema } from "@/lib/validations/auth";
import { sanitizeInput } from "@/lib/sanitize";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 1. Zod Validation
    const validationResult = subscriberSignUpSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { message: "Validation error", errors: validationResult.error.format() },
        { status: 400 }
      );
    }

    const { firstName, lastName, email, password } = validationResult.data;

    // 2. Sanitization (XSS and NoSQL injection)
    const sanitizedFirstName = sanitizeInput(firstName);
    const sanitizedLastName = sanitizeInput(lastName);
    const sanitizedEmail = sanitizeInput(email);
    // Note: We don't strictly sanitize passwords against XSS because they are hashed 
    // and never displayed. Sanitizing them might break strong passwords with special chars.

    await connectToDatabase();

    // 3. Check if user exists
    const existingUser = await Subscriber.findOne({ email: sanitizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { message: "A user with this email already exists" },
        { status: 409 }
      );
    }

    // 4. Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 5. Create user
    const newSubscriber = new Subscriber({
      firstName: sanitizedFirstName,
      lastName: sanitizedLastName,
      email: sanitizedEmail,
      password: hashedPassword,
    });

    await newSubscriber.save();

    // 6. Generate JWT Token using jose (Edge compatible)
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = await new SignJWT({ 
        id: newSubscriber._id, 
        email: newSubscriber.email,
        role: "subscriber"
      })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("30d")
      .sign(secret);

    // Return successful response (without the password)
    return NextResponse.json(
      {
        message: "Subscriber created successfully",
        user: {
          id: newSubscriber._id,
          firstName: newSubscriber.firstName,
          lastName: newSubscriber.lastName,
          email: newSubscriber.email,
        },
        token
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
