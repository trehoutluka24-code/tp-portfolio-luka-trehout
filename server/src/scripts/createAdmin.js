import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import Administrator from "../models/Administrator.js";

await mongoose.connect(process.env.MONGODB_URI)

if ((await Administrator.countDocuments()) > 0 ) {
    console.log("Un admin existe déjà");
    await mongoose.disconnect();
    process.exit(0)
}

const email = process.argv[2];

const password = process.argv[3];

if (!email || !password) {
    console.error("L'email et le mot de passe sont requis");
    await mongoose.disconnect();
    process.exit(1);
}

const hashPassword = await bcrypt.hash(password, 10);

await Administrator.create({ email, password_hash: hashPassword})

console.log("Admin créé");
await mongoose.disconnect();