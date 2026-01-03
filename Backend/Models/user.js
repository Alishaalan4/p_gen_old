import mongoose from "mongoose";

const userschema = mongoose.Schema(
    {
        name: { type: String, required: true },
        email: { type: String, unique: true, required: true },
        password: { type: String, required: true }, // hashed
        role: { type: String, enum: ['admin', 'user'], default: 'user' },
        phone: { type: String },
        address: { type: String },
        tokenVersion: {
        type: Number,
        default: 0
        }
},
    { timestamps: true }
)

export const User = mongoose.model('User',userschema)