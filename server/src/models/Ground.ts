import mongoose, { Schema, Document } from 'mongoose';

export interface IGround extends Document {
  ownerId: mongoose.Types.ObjectId;
  name: string;
  location: string;
  city: string;
  pricePerHour: number;
  description: string;
  facilities: string[];
  blockDates: Date[];
  availableTimeSlots: string[];
  images: string[];
  isVerified: boolean;
  rating: number;
  totalReviews: number;
  createdAt: Date;
}

const GroundSchema: Schema = new Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  location: { type: String, required: true },
  city: { type: String, required: true },
  pricePerHour: { type: Number, required: true },
  description: { type: String },
  facilities: [{ type: String }],
  blockDates: [{ type: Date }],
  availableTimeSlots: [{ type: String }],
  images: [{ type: String }],
  isVerified: { type: Boolean, default: false },
  rating: { type: Number, default: 0 },
  totalReviews: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IGround>('Ground', GroundSchema);
