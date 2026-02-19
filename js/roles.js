import { getSession } from "./auth.js";

export function requireRole(allowedRoles = []) {

    const user = getSession();

    if (!user) {
        window.location.href = "index.html";
        return false;
    }

    if (!allowedRoles.includes(user.role)) {
        alert("Acceso denegado");
        window.location.href = "dashboard.html";
        return false;
    }

    return true;
}
