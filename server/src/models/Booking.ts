import mongoose, { Schema, Document } from 'mongoose';

export enum BookingStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  CANCELLED = 'cancelled',
  COMPLETED = 'completed'
}

export interface IBooking extends Document {
  groundId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  ownerId: mongoose.Types.ObjectId;
  date: Date;
  timeSlot: string;
  bookingStatus: BookingStatus;
  ownerNotes?: string;
  userNotes?: string;
  advanceReceived: boolean;
  markedCompleted: boolean;
  createdAt: Date;
}

const BookingSchema: Schema = new Schema({
  groundId: { type: mongoose.Schema.Types.ObjectId, ref: 'Ground', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  bookingStatus: { type: String, enum: Object.values(BookingStatus), default: BookingStatus.PENDING },
  ownerNotes: { type: String },
  userNotes: { type: String },
  advanceReceived: { type: Boolean, default: false },
  markedCompleted: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IBooking>('Booking', BookingSchema);
