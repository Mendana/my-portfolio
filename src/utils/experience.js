// Utilidades para trabajar con las experiencias agrupadas por empresa.
// Las fechas se guardan como "MM-YYYY" o "present".

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Convierte una fecha a un índice absoluto de mes (año * 12 + mes).
export function toMonthIndex(dateStr) {
    if (dateStr === "present") {
        const now = new Date();
        return now.getFullYear() * 12 + now.getMonth();
    }
    const [month, year] = dateStr.split("-").map(Number);
    return year * 12 + (month - 1);
}

export function formatDate(dateStr) {
    if (dateStr === "present") return "Present";
    const [month, year] = dateStr.split("-").map(Number);
    return `${MONTH_NAMES[month - 1]} ${year}`;
}

// Igual que LinkedIn: el mes inicial y el final cuentan como completos.
export function monthsBetween(start, end) {
    return toMonthIndex(end) - toMonthIndex(start) + 1;
}

export function formatMonths(totalMonths) {
    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;
    const parts = [];
    if (years > 0) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
    if (months > 0) parts.push(`${months} ${months === 1 ? "month" : "months"}`);
    return parts.join(" ") || "0 months";
}

// Meses distintos cubiertos por un conjunto de posiciones (sin doble conteo si se solapan).
export function countDistinctMonths(positions) {
    const covered = new Set();
    positions.forEach(({ startDate, endDate }) => {
        for (let m = toMonthIndex(startDate); m <= toMonthIndex(endDate); m++) covered.add(m);
    });
    return covered.size;
}

export function companyStart(company) {
    return Math.min(...company.positions.map((p) => toMonthIndex(p.startDate)));
}

export function companyEnd(company) {
    return Math.max(...company.positions.map((p) => toMonthIndex(p.endDate)));
}

// Más reciente primero (por fecha de fin y, a igualdad, de inicio).
export function sortByMostRecent(a, b) {
    return companyEnd(b) - companyEnd(a) || companyStart(b) - companyStart(a);
}

export function sortPositionsByMostRecent(a, b) {
    return toMonthIndex(b.endDate) - toMonthIndex(a.endDate) || toMonthIndex(b.startDate) - toMonthIndex(a.startDate);
}
