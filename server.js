require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const fruitsRoutes = require("./routes/fruits");

const app = express();
app.use(express.json());

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/mango-crud";

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

mongoose.connection.on("connected", () => {
  console.log("MongoDB connecté");
});

mongoose.connection.on("error", (err) => {
  console.error("Erreur MongoDB :", err);
});

app.use("/api/fruits", fruitsRoutes);

app.get("/", (req, res) => {
  res.send("API CRUD MongoDB prête. Utilisez /api/fruits");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
