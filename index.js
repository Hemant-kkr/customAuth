import express from 'express';
import { configDotenv } from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
configDotenv();
app.use(express.static(path.join(__dirname,'public')));

app.get('/',(req,res)=>{
   res.sendFile(path.join(__dirname,"public",'index.html'));
})

app.listen(process.env.PORT,()=>{
    console.log(`Server is started at http://localhost:${process.env.PORT}`);
})