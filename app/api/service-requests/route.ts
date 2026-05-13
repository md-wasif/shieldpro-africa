import { NextResponse } from "next/server";
import { jwtVerify } from "jose";
import connectToDatabase from "@/lib/db";
import Subscriber from "@/lib/models/Subscriber";
import ServiceRequest from "@/lib/models/ServiceRequest";
import { z } from "zod";

const createServiceRequestSchema = z.object({
  serviceType: z.enum(['legal', 'medical', 'insurance']),
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().min(20, 'Description must be at least 20 characters'),
  priority: z.enum(['low', 'normal', 'high']),
});

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Verify JWT token
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== 'subscriber') {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectToDatabase();

    // Verify user exists
    const user = await Subscriber.findById(payload.id);
    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // Fetch all service requests for the user
    const requests = await ServiceRequest.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .lean();

    // Get stats
    const stats = {
      total: requests.length,
      pending: requests.filter(r => r.status === 'pending').length,
      inProgress: requests.filter(r => r.status === 'in-progress').length,
      completed: requests.filter(r => r.status === 'completed').length,
      cancelled: requests.filter(r => r.status === 'cancelled').length,
    };

    return NextResponse.json({
      requests: requests.map(req => ({
        id: req._id,
        serviceType: req.serviceType,
        title: req.title,
        description: req.description,
        priority: req.priority,
        status: req.status,
        createdAt: req.createdAt,
        updatedAt: req.updatedAt,
      })),
      stats,
    });
  } catch (error) {
    console.error("Service request fetch error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Verify JWT token
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    if (payload.role !== 'subscriber') {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();

    // Validate request body
    const validationResult = createServiceRequestSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { message: "Validation error", errors: validationResult.error.format() },
        { status: 400 }
      );
    }

    const { serviceType, title, description, priority } = validationResult.data;

    await connectToDatabase();

    // Verify user exists
    const user = await Subscriber.findById(payload.id);
    if (!user) {
      return NextResponse.json(
        { message: "User not found" },
        { status: 404 }
      );
    }

    // Create service request
    const serviceRequest = new ServiceRequest({
      userId: user._id,
      serviceType,
      title,
      description,
      priority,
      status: 'pending',
    });

    await serviceRequest.save();

    return NextResponse.json(
      {
        message: "Service request created successfully",
        request: {
          id: serviceRequest._id,
          serviceType: serviceRequest.serviceType,
          title: serviceRequest.title,
          description: serviceRequest.description,
          priority: serviceRequest.priority,
          status: serviceRequest.status,
          createdAt: serviceRequest.createdAt,
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Service request creation error:", error);
    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 }
    );
  }
}