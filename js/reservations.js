import { KEYS, getData, saveData } from "./storage.js";

function isPastDate(date) {
    const selected = new Date(date);
    const now = new Date();

    return selected < now;
}

export function createReservation(data, userId) {

    if (!data?.date || !data?.service) {
        return { success: false, message: "Datos incompletos" };
    }

    if (isPastDate(data.date)) {
        return { success: false, message: "No se permiten fechas pasadas" };
    }

    const reservations = getData(KEYS.RESERVATIONS);

    const newReservation = {
        id: crypto.randomUUID(),
        userId,
        clientName: data.clientName || "",
        service: data.service,
        date: data.date,
        status: "pendiente",
        createdAt: new Date().toISOString()
    };

    reservations.push(newReservation);

    saveData(KEYS.RESERVATIONS, reservations);

    return { success: true, reservation: newReservation };
}

export function updateStatus(id, status) {

    const reservations = getData(KEYS.RESERVATIONS);

    const reservation = reservations.find(r => r.id === id);
    if (!reservation) return false;

    reservation.status = status;

    saveData(KEYS.RESERVATIONS, reservations);

    return true;
}

export function deleteReservation(id) {

    const reservations = getData(KEYS.RESERVATIONS);
    const filtered = reservations.filter(r => r.id !== id);

    saveData(KEYS.RESERVATIONS, filtered);

    return true;
}

export function getReservations() {
    return getData(KEYS.RESERVATIONS);
}
