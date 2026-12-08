import {Router} from "express";


const router = Router();


router.get("/api/skills", (req, res) => {
    res.send("Hello from skill routes");
});