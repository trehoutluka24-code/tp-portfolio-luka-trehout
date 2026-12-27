import mongoose from "mongoose";

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    type: {
        type: String,
        required: true,
        trim: true
    }
});

export default mongoose.model("Skill", skillSchema);