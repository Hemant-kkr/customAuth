import express from "express";
const app = express();

//importing thirdparty and inbuilt modules
import { configDotenv } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import expressEjsLayouts from "express-ejs-layouts";

//importing routes
import errorHandling from "./src/middlewares/errorHandling.js";
import authRoute from "./src/routes/auth.route.js";
import pageRoutes from './src/routes/pages.route.js';
import questionRoute from './src/routes/question.route.js'

//all constants and variables
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//thirdpary middleware setup
app.use(express.json());
configDotenv();
app.use(cookieParser(process.env.SECRET_KEY))
app.use(morgan('dev'))
app.use(express.static(path.join(__dirname, "public")));

//ejs setup
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'src','views'));

//express-ejs-layouts middleware setup
app.use(expressEjsLayouts);
app.set('layout','layouts/main')
app.set("layout extractScripts", true)


//routing 
app.use("/",pageRoutes)
app.use("/api/auth", authRoute);
app.use('/api/question',questionRoute);
//undefined request handling
app.all(/.*/, (req, res) => {
  res.status(400).send("<h1>This route is not defined yet</h1>");
});

app.use(errorHandling);
app.listen(process.env.PORT, () => {
  console.log(`Server is started at http://localhost:${process.env.PORT}`);
});
  