import Message from "../models/message.model.js";

export const getAllMessages = async (req, res) => {
    try {
        const messages = await Message.find().sort({send_date: -1});
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMessageById = async (req, res) => {
    try {
        const message = await Message.findById(req.params.id);
        if (!message) {
            return res.status(404).json({ message: "Message not found" });
        }
        res.status(200).json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const createMessage = async (req, res) => {
    try {
        const {name, email, subject, content} = req.body;
        if (!name || !email || !subject || !content) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const message = new Message({name, email, subject, content});
        await message.save();
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteMessage = async (req, res) => {
    try {
        const message = await Message.findByIdAndDelete(req.params.id);
        if (!message) {
            return res.status(404).json({ message: "Message not found" });
        }
        res.status(200).json({ message: "Message deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const markAsRead = async (req, res) => {
    try {
        const message = await Message.findByIdAndUpdate(req.params.id, { is_read: true }, { new: true });
        if (!message) {
            return res.status(404).json({ message: "Message not found" });
        }
        res.status(200).json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};