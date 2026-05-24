import mongoose, { Schema } from 'mongoose';

const ActivitySchema = new Schema(
  {
    action: { type: String, required: true },
    user: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
  },
  { _id: false }
);

const TicketSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
    category: { type: String, required: true, trim: true },
    assignedTo: { type: String, default: '' },
    status: { type: String, enum: ['Open', 'In Progress', 'Closed'], default: 'Open' },
    createdBy: { type: String, required: true },
    activity: [ActivitySchema],
  },
  { timestamps: true }
);

export const Ticket = mongoose.models.Ticket ?? mongoose.model('Ticket', TicketSchema);
