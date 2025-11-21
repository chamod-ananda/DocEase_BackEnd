import mongoose, { Document, Schema } from "mongoose"

export interface IAppointment extends Document {
    _id: mongoose.Types.ObjectId
    patientId: mongoose.Types.ObjectId
    doctorId: mongoose.Types.ObjectId
    appointmentDate: Date // YYYY-MM-DD
    slot: string // e.g., "10:00-10:30"
    type: "CONSULTATION" | "FOLLOW_UP" | "EMERGENCY"
    status: "SCHEDULED" | "COMPLETED" | "CANCELLED" | "NO_SHOW"
    symptoms?: string
    notes?: string
    createdAt?: Date
    updatedAt?: Date
}

const AppointmentSchema = new Schema<IAppointment>({
    patientId: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    // prescriptionId: { type: Schema.Types.ObjectId, ref: "Prescription" }
    appointmentDate: { type: Date, required: true },
    slot: { type: String, required: true },
    type: { type: String, enum: ["CONSULTATION", "FOLLOW_UP", "EMERGENCY"], required: true },
    status: { type: String, enum: ["SCHEDULED", "COMPLETED", "CANCELLED", "NO_SHOW"], required: true },
    symptoms: { type: String, required: false },
    notes: { type: String, required: false },
},
{ timestamps: true })

export const Appointment = mongoose.model<IAppointment>("Appointment", AppointmentSchema)