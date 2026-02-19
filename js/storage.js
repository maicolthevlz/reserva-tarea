export const KEYS = {
    USERS: "pf3_users",
    RESERVATIONS: "pf3_reservations",
    SESSION: "pf3_session"
};

export function initDB() {

    if (!localStorage.getItem(KEYS.USERS)) {
        const users = [
            {
                id: crypto.randomUUID(),
                name: "Admin",
                email: "admin@demo.com",
                password: "1234",
                role: "admin"
            },
            {
                id: crypto.randomUUID(),
                name: "Operator",
                email: "operator@demo.com",
                password: "1234",
                role: "operator"
            }
        ];

        localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    }

    if (!localStorage.getItem(KEYS.RESERVATIONS)) {
        localStorage.setItem(KEYS.RESERVATIONS, JSON.stringify([]));
    }
}

export function getData(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
}

export function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}
