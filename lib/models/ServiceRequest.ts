import mongoose, { Schema, Document, Model } from "mongoose";

export interface IServiceRequest extends Document {
  userId: mongoose.Types.ObjectId;
  serviceType: 'legal' | 'medical' | 'insurance';
  title: string;
  description: string;
  priority: 'low' | 'normal' | 'high';
  status: 'pending' | 'in-progress' | 'completed' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

const ServiceRequestSchema: Schema<IServiceRequest> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'Subscriber',
      required: true,
    },
    serviceType: {
      type: String,
      enum: ['legal', 'medical', 'insurance'],
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    priority: {
      type: String,
      enum: ['low', 'normal', 'high'],
      default: 'normal',
    },
    status: {
      type: String,
      enum: ['pending', 'in-progress', 'completed', 'cancelled'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
    collection: "service_requests",
  }
);

// Prevent re-compilation of model in development
const ServiceRequest: Model<IServiceRequest> =
  mongoose.models.ServiceRequest || mongoose.model<IServiceRequest>("ServiceRequest", ServiceRequestSchema);

export default ServiceRequest;