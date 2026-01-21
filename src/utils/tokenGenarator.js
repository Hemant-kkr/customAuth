import fs from 'fs/promises'
import path from 'path';
import { fileURLToPath } from 'url';
const __filename= fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const tokenFile = path.join(__dirname,'../../', 'DB','authToken.json');
export async function generateToken(email) {
    const allTokens = await fs.readFile(tokenFile,'utf-8');
    const parsedtokens = JSON.parse(allTokens);
    const isLogged = parsedtokens.find((item)=>item.email==email);
    if(isLogged)
    {
        return isLogged.token;
    }
    else{
        const newLoginToken ={
            email:email,
            token:Math.random()
        }
        console.log(newLoginToken)
        parsedtokens.push(newLoginToken);
        await fs.writeFile(tokenFile,JSON.stringify(parsedtokens));
        return newLoginToken.token;
    }
}

export async function verify (token) {
    try{const allTokens = await fs.readFile(tokenFile,'utf-8');
      const parsedtokens = JSON.parse(allTokens);
    //   console.log(token)
    const isUser = parsedtokens.find((item)=>item.token==token);
    if(isUser)
    {
        return isUser;
    }
    else{
        return null;
    }}
    catch(error)
    {
     throw error
    }
}