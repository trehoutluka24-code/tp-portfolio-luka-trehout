import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Administrator from "../models/Administator";
import { createProject } from "./project.controller";

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        
    }
}