import fs from "fs/promises";

export async function getAllUsers(path) {
  try {
    const regesteredUsers = await fs.readFile(path, "utf-8");
    return JSON.parse(regesteredUsers);
  } catch (error) {
    throw error;
  }
}

export async function setUser(path, user) {
  try {
    const users = await getAllUsers(path);
    users.push(user);
    await fs.writeFile(path, JSON.stringify(users));
    return true;
  } catch (error) {
    throw error;
    return false;
  }
}
