import { getSession, logout } from "./auth.js";
import { 
    getReservations, 
    updateStatus, 
    deleteReservation 
} from "./reservations.js";

export function initDashboard() {

    const user = getSession();
    if (!user) return;

    const table = document.getElementById("reservationTable");
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }

    if (!table) return;

    renderTable(user);
}

function renderTable(user) {

    const table = document.getElementById("reservationTable");
    const data = getReservations();

    const filtered = user.role === "client"
        ? data.filter(r => r.userId === user.id)
        : data;

    table.innerHTML = "";

    filtered.forEach(r => {

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${r.clientName}</td>
            <td>${r.service}</td>
            <td>${r.date}</td>
            <td>${r.status}</td>
            <td class="actions-cell"></td>
        `;

        const actionsCell = tr.querySelector(".actions-cell");

        appendActions(actionsCell, user, r);

        table.appendChild(tr);
    });
}

function appendActions(container, user, r) {

    if (user.role === "admin") {

        container.appendChild(
            createButton("Confirmar", "btn-success", () => {
                updateStatus(r.id, "confirmada");
                initDashboard();
            })
        );

        container.appendChild(
            createButton("Cancelar", "btn-danger", () => {
                updateStatus(r.id, "cancelada");
                initDashboard();
            })
        );

        container.appendChild(
            createButton("Eliminar", "btn-secondary", () => {
                deleteReservation(r.id);
                initDashboard();
            })
        );
    }

    if (user.role === "operator") {

        container.appendChild(
            createButton("Confirmar", "btn-success", () => {
                updateStatus(r.id, "confirmada");
                initDashboard();
            })
        );
    }

    if (user.role === "client") {

        container.appendChild(
            createButton("Cancelar", "btn-danger", () => {
                updateStatus(r.id, "cancelada");
                initDashboard();
            })
        );
    }
}

function createButton(text, className, onClick) {

    const btn = document.createElement("button");
    btn.textContent = text;
    btn.className = `btn ${className} btn-sm me-1`;

    btn.addEventListener("click", onClick);

    return btn;
}
