import express from "express";
import { configDotenv } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

import errorHandling from "./src/middlewares/errorHandling.js";
import authRoute from "./src/routes/auth.route.js";
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
configDotenv();
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use("api/auth",authRoute);

app.use("api/auth",authRoute);

app.all(/.*/, (req, res) => {
  res.status(400).send("<h1>This route is not defined yet</h1>");
});
app.use(errorHandling);
app.listen(process.env.PORT, () => {
  console.log(`Server is started at http://localhost:${process.env.PORT}`);
});
