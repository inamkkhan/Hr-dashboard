import React from "react";

export type AttendanceRow = {
    date: string;
    in?: string | null;
    out?: string | null;
};

type Props = {
    rows?: AttendanceRow[] | null;
};

function calcHours(inT?: string | null, outT?: string | null) {
    if (!inT || !outT) return "—";
    const [ih, im] = inT.split(":").map(Number);
    const [oh, om] = outT.split(":").map(Number);
    let mins = (oh * 60 + om) - (ih * 60 + im);
    if (Number.isNaN(mins) || mins < 0) mins = 0;
    return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

export default function AttendanceTable({ rows }: Props) {
    const safeRows: AttendanceRow[] = Array.isArray(rows) ? rows.filter(Boolean) : [];

    if (safeRows.length === 0) {
        return <div className="card">No attendance records found.</div>;
    }

    return (
        <div className="card">
            <table className="att-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Check-in</th>
                        <th>Check-out</th>
                        <th>Total</th>
                    </tr>
                </thead>
                <tbody>
                    {safeRows.map((row) => {
                        const checkIn = row["in"] ?? null;
                        const checkOut = row["out"] ?? null;
                        return (
                            <tr key={row.date}>
                                <td>{row.date}</td>
                                <td>{checkIn ?? "—"}</td>
                                <td>{checkOut ?? "—"}</td>
                                <td>{calcHours(checkIn, checkOut)}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}
