import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Administrator from "../models/Administrator.js";

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: "L'email et le mot de passe sont requis"});
        }

        const admin = await Administrator.findOne({ email });
        if (!admin) {
            return res.status(401).json({ message: "Identifiants incorrects"});
        }

        const isMatch = await bcrypt.compare(password, admin.password_hash)

        if (!isMatch) {
            return res.status(401).json({ message : "Identifiants incorrects"})
        }

        const token = jwt.sign({ id: admin._id}, process.env.JWT_SECRET, { expiresIn : "1d"})
        res.status(200).json({token})
        
    } catch (error) {
        res.status(500).json({ message: "Erreur interne du serveur "})
    }
}