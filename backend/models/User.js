import mongoose from "mongoose";
import { hashPassword } from "../services/passwordService.js";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            maxlength: 254
        },
        password: {
            type: String,
            required: true,
            select: false
        },
        role: {
            type: String,
            enum: ["user", "admin"],
            default: "user"
        }
    },
    { timestamps: true }
);

export async function hashPasswordBeforeSave() {
    if (this.isModified("password")) {
        this.password = await hashPassword(this.password);
    }
}

userSchema.pre("save", hashPasswordBeforeSave);

export default mongoose.model("User", userSchema);
