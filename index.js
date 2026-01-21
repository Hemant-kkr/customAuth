import express from "express";
import { configDotenv } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import errorHandling from "./src/middlewares/errorHandling.js";
import authRoute from "./src/routes/auth.route.js";
import protectedRoute from './src/routes/protected.route.js';
import morgan from "morgan";
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
configDotenv();
app.use(cookieParser(process.env.SECRET_KEY))
app.use(morgan('dev'))
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use("/api/auth", authRoute);
app.use('/api/all',protectedRoute );
app.all(/.*/, (req, res) => {
  res.status(400).send("<h1>This route is not defined yet</h1>");
});
// app.use(errorHandling);
app.listen(process.env.PORT, () => {
  console.log(`Server is started at http://localhost:${process.env.PORT}`);
});
