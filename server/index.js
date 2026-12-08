import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Endpoint untuk mengambil data portofolio
app.get("/api/profile", (req, res) => {
  try {
    const dataPath = path.join(__dirname, "data", "profile.json");
    const raw = fs.readFileSync(dataPath, "utf-8");
    res.json(JSON.parse(raw));
  } catch (err) {
    res.status(500).json({ error: "Gagal memuat data portofolio." });
  }
});

// Sajikan folder assets (foto, CV, dll.)
const assetsDir = path.resolve(__dirname, "..", "assets");
if (fs.existsSync(assetsDir)) {
  app.use("/assets", express.static(assetsDir));
}

// Pada mode produksi, sajikan hasil build React (client/dist)
const clientDist = path.resolve(__dirname, "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server Node.js berjalan di http://localhost:${PORT}`);
  });
}

export default app;
