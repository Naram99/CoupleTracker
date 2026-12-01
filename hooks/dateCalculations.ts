export type YMDDifference = {
    years: number;
    months: number;
    days: number;
};

// export function calculateYMDDiff(from: number, to: number): YMDDifference {
//     const fromDate = new Date(from);
//     const toDate = new Date(to);
//     let years = toDate.getFullYear() - fromDate.getFullYear();
//     let months = toDate.getMonth() - fromDate.getMonth();
//     let days = toDate.getDate() - fromDate.getDate();
//
//     if (days < 0) {
//         months -= 1;
//         // Vegyük az előző hónap utolsó napját
//         const prevMonth = new Date(toDate.getFullYear(), toDate.getMonth(), 0);
//         days += prevMonth.getDate();
//     }
//
//     if (months < 0) {
//         years -= 1;
//         months += 12;
//     }
//
//     return { years, months, days };
// }

export function calculateDayDiff(from: number, to: number): number {
    const fromDate = new Date(from);
    const toDate = new Date(to);

    return Math.floor(
        (Date.UTC(toDate.getFullYear(), toDate.getMonth(), toDate.getDate()) -
            Date.UTC(fromDate.getFullYear(), fromDate.getMonth(), fromDate.getDate())) /
            (1000 * 60 * 60 * 24)
    );
}

export function calculateYMDDiff(from: number, to: number): YMDDifference {
    if (from > to) {
        throw new Error("Invalid dates!");
    }

    const fromDate = new Date(from);
    const toDate = new Date(to);

    let fullMonths =
        (toDate.getFullYear() - fromDate.getFullYear()) * 12 +
        (toDate.getMonth() - fromDate.getMonth());

    let anchorDay = Math.min(
        fromDate.getDate(),
        getDaysInMonth(toDate.getFullYear(), toDate.getMonth())
    );
    let anchorDate = new Date(fromDate.getFullYear(), fromDate.getMonth() + fullMonths, anchorDay);

    if (anchorDate.getTime() > toDate.getTime()) {
        fullMonths -= 1;
        anchorDay = Math.min(
            fromDate.getDate(),
            getDaysInMonth(toDate.getFullYear(), toDate.getMonth() - 1)
        );
    }

    anchorDate = new Date(fromDate.getFullYear(), fromDate.getMonth() + fullMonths, anchorDay);

    let years = Math.floor(fullMonths / 12);
    let months = fullMonths % 12;

    let days = calculateDayDiff(anchorDate.getTime(), to);

    return { years, months, days };
}

function getDaysInMonth(year: number, month: number): number {
    return new Date(year, month + 1, 0).getDate();
}
