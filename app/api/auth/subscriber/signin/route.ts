import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import connectToDatabase from "@/lib/db";
import Subscriber from "@/lib/models/Subscriber";
import { subscriberSignInSchema } from "@/lib/validations/auth";
import { sanitizeInput } from "@/lib/sanitize";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 1. Zod Validation
    const validationResult = subscriberSignInSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { message: "Validation error", errors: validationResult.error.format() },
        { status: 400 }
      );
    }

    const { email, password } = validationResult.data;

    // 2. Sanitization
    const sanitizedEmail = sanitizeInput(email);

    await connectToDatabase();

    // 3. Find user
    const user = await Subscriber.findOne({ email: sanitizedEmail });
    if (!user) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // 4. Verify password
    const isPasswordValid = await bcrypt.compare(password, user.password as string);
    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // 5. Generate JWT Token
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const token = await new SignJWT({ 
        id: user._id.toString(), 
        email: user.email,
        role: "subscriber"
      })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("30d")
      .sign(secret);

    // Return successful response
    return NextResponse.json(
      {
        message: "Signed in successfully",
        user: {
          id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
        token
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Signin error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}
