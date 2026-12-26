import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import { verifyToken } from "./middlewares/auth.middleware.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("API Portfolio OK");
});

app.use("/api/auth", authRoutes)
app.get("/api/test-auth", verifyToken, (req, res) => {
  res.json({message: "Accès autorisé", admin: req.admin});
});

try {
  await connectDB();

  app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});

} catch (error) {
  console.error("Erreur lors de la connexion à la base de données :", error);
  process.exit(1);

}

