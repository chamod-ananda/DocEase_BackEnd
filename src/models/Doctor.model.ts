import mongoose, { Document, Schema } from "mongoose"

export interface IDoctor extends Document {
    _id: mongoose.Types.ObjectId
    userId: mongoose.Types.ObjectId
    specialization: string
    licenseNumber: string
    yearsOfExperience: number
    qualifications: string[]
    schedule: [{
        day: string,
        slots: string[]
    }]
    fees: number
    status: "ACTIVE" | "INACTIVE" 
}

const DoctorSchema = new Schema<IDoctor>({
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    specialization: { type: String, required: true },
    licenseNumber: { type: String, required: true, unique: true },
    yearsOfExperience: { type: Number, required: true },
    qualifications: { type: [String], required: true },
    schedule: [{
        day: { type: String, required: true },
        slots: { type: [String], required: true }
    }],
    fees: { type: Number, required: true },
    status: { type: String, enum: ["ACTIVE", "INACTIVE"], required: true }
})

export const Doctor = mongoose.model<IDoctor>("Doctor", DoctorSchema)