import { initDB } from "./storage.js";
import { registerUser, findUser } from "./users.js";
import { createReservation, getReservations, deleteReservation, updateStatus } from "./reservations.js";
import { showAlert } from "./ui.js";
import { getSession, logout } from "./auth.js";

document.addEventListener("DOMContentLoaded", () => {

    initDB();

    const page = document.body.dataset.page;

    /* =========================
       LOGIN (index.html)
    ========================== */
    if (page === "login") {

        const form = document.querySelector("#loginForm");
        if (!form) return;

        form.addEventListener("submit", e => {
            e.preventDefault();

            const email = form.email?.value.trim();
            const password = form.password?.value.trim();

            if (!email || !password) {
                showAlert("Completa todos los campos");
                return;
            }

            const user = findUser(email, password);

            if (!user) {
                showAlert("Credenciales incorrectas");
                return;
            }

            localStorage.setItem("pf3_session", JSON.stringify(user));

            // ✅ Redirige correctamente dentro de /html
            window.location.href = "dashboard.html";
        });
    }

    /* =========================
       REGISTER (register.html)
    ========================== */
    if (page === "register") {

        const form = document.querySelector("#registerForm");
        if (!form) return;

        form.addEventListener("submit", e => {
            e.preventDefault();

            const name = form.name?.value.trim();
            const email = form.email?.value.trim();
            const password = form.password?.value.trim();

            if (!name || !email || !password) {
                showAlert("Completa todos los campos");
                return;
            }

            const result = registerUser(name, email, password);

            if (!result.success) {
                showAlert(result.message);
                return;
            }

            showAlert("Usuario registrado correctamente");

            // ✅ Volver al login (index.html)
            window.location.href = "index.html";
        });
    }

    /* =========================
       DASHBOARD (dashboard.html)
    ========================== */
    if (page === "dashboard") {

        const user = getSession();

        // ✅ Si no hay sesión → volver a index.html
        if (!user) {
            window.location.href = "index.html";
            return;
        }

        const logoutBtn = document.querySelector("#logoutBtn");
        logoutBtn?.addEventListener("click", () => {
            logout();
            window.location.href = "index.html";
        });

        renderReservations(user);
        initReservationForm(user);
    }
});


/* =========================
   FUNCIONES AUXILIARES
========================== */

function renderReservations(user) {

    const container = document.querySelector("#reservationList");
    if (!container) return;

    const reservations = getReservations()
        .filter(r => user.role === "admin" || r.userId === user.id);

    container.innerHTML = "";

    if (reservations.length === 0) {
        container.innerHTML = `<p class="text-muted">No hay reservas aún.</p>`;
        return;
    }

    reservations.forEach(r => {

        const div = document.createElement("div");
        div.classList.add("reservation-card", "mb-3", "p-3", "border", "rounded");

        div.innerHTML = `
            <p><strong>Cliente:</strong> ${r.clientName}</p>
            <p><strong>Servicio:</strong> ${r.service}</p>
            <p><strong>Fecha:</strong> ${r.date}</p>
            <p><strong>Estado:</strong> ${r.status}</p>
            <div class="d-flex gap-2">
                <button data-id="${r.id}" class="delete-btn btn btn-sm btn-danger">Eliminar</button>
                ${user.role !== "client"
                    ? `<button data-id="${r.id}" class="status-btn btn btn-sm btn-warning">Confirmar</button>`
                    : ""
                }
            </div>
        `;

        container.appendChild(div);
    });

    // Eliminar
    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            deleteReservation(btn.dataset.id);
            renderReservations(user);
        });
    });

    // Cambiar estado
    document.querySelectorAll(".status-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            updateStatus(btn.dataset.id, "confirmada");
            renderReservations(user);
        });
    });
}


function initReservationForm(user) {

    const form = document.querySelector("#reservationForm");
    if (!form) return;

    form.addEventListener("submit", e => {
        e.preventDefault();

        const clientName = form.clientName?.value.trim();
        const service = form.service?.value.trim();
        const date = form.date?.value;

        if (!service || !date) {
            showAlert("Servicio y fecha son obligatorios");
            return;
        }

        const result = createReservation({
            clientName,
            service,
            date
        }, user.id);

        if (!result.success) {
            showAlert(result.message);
            return;
        }

        form.reset();
        renderReservations(user);
    });
}
