import fs from "fs";
import path from "path";
import multer from "multer";
import { v4 as uuidv4 } from "uuid";

const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

fs.mkdirSync(UPLOAD_DIR, { recursive: true});

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (req, file, cb) => {
        const base = path.basename(file.originalname).replace(/\s+/g, '_');
        cb(null, `${uuidv4()}-${base}`);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypesForUpload = 
    ["image/jpeg", "image/png", "image/webp"];

    if (allowedTypesForUpload.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Format de fichier non autorisé"), false);
    }
};

export const uploadSingleFileMiddleware = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024}
}).single("file");