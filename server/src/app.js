import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import skillRoutes from "./routes/skill.routes.js";
import projectRoutes from "./routes/project.routes.js"
import experienceRoutes from "./routes/experience.routes.js"
import messageRoutes from "./routes/message.routes.js"
import profileRoutes from "./routes/profile.routes.js"
import path from "path";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.send("API Portfolio OK");
});

app.use("/api/auth", authRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/experiences", experienceRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/profile", profileRoutes)



try {
  await connectDB();

  app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});

} catch (error) {
  console.error("Erreur lors de la connexion à la base de données :", error);
  process.exit(1);

}

