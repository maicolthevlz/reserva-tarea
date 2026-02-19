import { KEYS, getData, saveData } from "./storage.js";

export function registerUser(name, email, password) {
    const users = getData(KEYS.USERS);

    if (users.find(u => u.email === email)) {
        return { success: false, message: "Email ya registrado" };
    }

    users.push({
        id: crypto.randomUUID(),
        name,
        email,
        password,
        role: "client"
    });

    saveData(KEYS.USERS, users);
    return { success: true };
}

export function findUser(email, password) {
    return getData(KEYS.USERS)
        .find(u => u.email === email && u.password === password);
}
