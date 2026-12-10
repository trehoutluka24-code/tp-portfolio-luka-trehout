import "dotenv/config";
import express from "express";
import { connectDB } from "./config/db.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API Portfolio OK");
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

