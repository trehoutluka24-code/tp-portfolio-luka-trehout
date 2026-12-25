import mongoose from "mongoose";

const administratorSchema = new mongoose.Schema({
    email : {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password_hash : {
        type: String,
        required: true,
        trim: true
    }
}, { timestamps: true});

export default mongoose.model("Administrator", administratorSchema);