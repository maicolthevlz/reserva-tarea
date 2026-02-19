import { KEYS } from "./storage.js";
import { registerUser, findUser } from "./users.js";

export function initAuthUI() {

    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    // LOGIN
    if (loginForm) {
        loginForm.addEventListener("submit", e => {
            e.preventDefault();

            const email = e.target.email.value.trim();
            const password = e.target.password.value.trim();

            const user = findUser(email, password);

            if (!user) {
                alert("Credenciales inválidas");
                return;
            }

            localStorage.setItem(KEYS.SESSION, JSON.stringify(user));
            window.location.href = "dashboard.html";
        });
    }

    // REGISTER
    if (registerForm) {
        registerForm.addEventListener("submit", e => {
            e.preventDefault();

            const name = e.target.name.value.trim();
            const email = e.target.email.value.trim();
            const password = e.target.password.value.trim();

            const result = registerUser(name, email, password);

            if (!result.success) {
                alert(result.message);
                return;
            }

            alert("Registro exitoso");
            window.location.href = "index.html";
        });
    }
}

export function getSession() {
    const session = localStorage.getItem(KEYS.SESSION);
    return session ? JSON.parse(session) : null;
}

export function logout() {
    localStorage.removeItem(KEYS.SESSION);
    window.location.href = "index.html";
}
