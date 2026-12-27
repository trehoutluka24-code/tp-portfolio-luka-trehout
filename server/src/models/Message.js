import mongoose, { mongo } from "mongoose";

const messageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },

    subject: {
        type: String,
        required: true,
    },

    content: {
        type: String,
        required: true,
    },

    send_date: {
        type: Date,
        default: Date.now,
    },

    is_read: {
        type: Boolean,
        default: false,
    },

    email: {
        type: String,
        required: true,
    }
});

export default mongoose.model("Message", messageSchema);  