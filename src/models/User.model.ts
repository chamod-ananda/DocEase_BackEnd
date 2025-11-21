import mongoose, { Document, Schema} from "mongoose"

export enum Role {
    ADMIN = "ADMIN",
    DOCTOR = "DOCTOR",
    PATIENT = "PATIENT"
}

export enum Status {
    NONE = "NONE",
    PENDING = "PENDING",
    APPROVED = "APPROVED",
    COMPLETED = "COMPLETED",
    CANCELLED = "CANCELLED"
}

export interface IUser extends Document {
    _id: mongoose.Types.ObjectId
    firstname?: string
    lastname?: string
    email: string
    password: string
    phone?: string
    roles: Role[]
    approved: Status
    createdAt: Date
    updatedAt: Date
}

const UserSchema = new Schema<IUser>({
    email: {
      type: String,
      unique: true,
      lowercase: true,
      required: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email"],
    },
    firstname: { type: String, required: true },
    lastname: { type: String, required: true },
    password: { type: String, required: true },
    phone: { type: String, required: false },
    roles: { type: [String], enum: Object.values(Role), default: [Role.PATIENT] },
    approved: { type: String, enum: Object.values(Status), default: Status.NONE },
},
{ timestamps: true })

UserSchema.virtual("fullName").get(function () {
  return `${this.firstname} ${this.lastname}`;
})

export const User = mongoose.model<IUser>("User", UserSchema)