import fs from 'fs/promises'

export async function getAllUsers(path) {
    try {
        const regesteredUsers =  await fs.readFile(path,'utf-8');
        return regesteredUsers;
    } catch (error) {
       console.log(error)
    }
}

export async function setUser(path,user) {
   try{ const users = await getAllUsers(path);
     users.push(user);
     await fs.writeFile(path,users);
     return true}
     catch(error)
     {
        console.log(error);
        return false;
     }
}