import mongoose, { Document, Schema } from "mongoose"

export interface IPatient extends Document {
    _id: mongoose.Types.ObjectId
    userId: mongoose.Types.ObjectId
    age: number
    gender: "MALE" | "FEMALE" | "OTHER",
    bloodGroup: "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-"
    allergies: string[]
    medicalHistory: [
        {
            condition: string,
            diagnosedDate: Date,
            notes?: string
        }
    ]
    emergencyContact: {
        name: string,
        relation: string,
        phone: string
    }
    status: "ACTIVE" | "INACTIVE"
}

const PatientSchema = new Schema<IPatient>({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    age: { type: Number, required: true },
    gender: { type: String, enum: ["MALE", "FEMALE", "OTHER"], required: true },
    bloodGroup: { type: String, enum: ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], required: true },
    allergies: { type: [String], required: false },
    medicalHistory: [{
        condition: { type: String, required: true },
        diagnosedDate: { type: Date, required: true },  
        notes: { type: String, required: false }
    }],
    emergencyContact: {
        name: { type: String, required: true },
        relation: { type: String, required: true },
        phone: { type: String, required: true }
    },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], required: true }
})

export const Patient = mongoose.model<IPatient>("Patient", PatientSchema)