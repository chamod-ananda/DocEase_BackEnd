import mongoose, { Document, Schema } from "mongoose"

export interface IPrescription extends Document {
    _id: mongoose.Types.ObjectId
    appointmentId: mongoose.Types.ObjectId
    patientId: mongoose.Types.ObjectId
    doctorId: mongoose.Types.ObjectId
    diagnosis: string
    medications: [
        {
            name: string,
            dosage: string,
            duration: string,
            notes?: string
        }
    ]
    notes?: string
    issuedAt?: Date
    createdAt?: Date
    updatedAt?: Date
}

const PrescriptionSchema = new Schema<IPrescription>({
    appointmentId: { type: Schema.Types.ObjectId, ref: "Appointment", required: true },
    patientId: { type: Schema.Types.ObjectId, ref: "Patient", required: true },
    doctorId: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    diagnosis: { type: String, required: true },
    medications: [{
        name: { type: String, required: true },
        dosage: { type: String, required: true },
        duration: { type: String, required: true },
        notes: { type: String, required: false }
    }],
    notes: { type: String, required: false },
    issuedAt: { type: Date, required: false }
},
{ timestamps: true })

export const Prescription = mongoose.model<IPrescription>("Prescription", PrescriptionSchema)