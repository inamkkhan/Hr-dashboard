import React from 'react'

type Row = {
    date: string
    in?: string | null
    out?: string | null
}

type Props = {
    rows?: Row[]
}

export default function SimpleBarChart({ rows = [] }: Props) {
    const present = rows.filter(r => !!r?.in).length
    const absent = rows.length - present
    const total = rows.length || 1
    const pPerc = Math.round((present / total) * 100)
    const aPerc = 100 - pPerc

    return (
        <div className="card chart-card">
            <div className="bar-wrap">
                <div className="bar">
                    <div style={{ width: `${pPerc}%` }} className="bar-present" />
                    <div style={{ width: `${aPerc}%` }} className="bar-absent" />
                </div>

                <div className="legend" style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                    <div> Present: {present}</div>
                    <div> Absent: {absent}</div>
                </div>
            </div>
        </div>
    )
}
