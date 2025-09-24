import React from 'react'

export type Review = {
    date?: string
    score?: number | null
}

type Props = {
    reviews?: Review[] | null
}

function colorClass(s?: number | null) {
    if (typeof s !== 'number') return 'red'
    if (s >= 4) return 'green'
    if (s >= 3) return 'yellow'
    return 'red'
}

export default function PerformanceSummary({ reviews }: Props) {
    const safe = Array.isArray(reviews) ? reviews.filter(Boolean) : []
    if (safe.length === 0) return null

    return (
        <div className="card">
            <h3>Performance (last 3)</h3>
            {safe.slice(0, 3).map((r, idx) => {
                const date = r.date ?? 'Unknown date'
                const score = typeof r.score === 'number' ? r.score : '—'
                return (
                    <div className="review-row" key={`${date}-${idx}`}>
                        <div>
                            <div className="bold">{date}</div>
                            <div className="muted">Score: {score}</div>
                        </div>
                        <div className={`pill ${colorClass(r.score)}`}>{typeof score === 'number' ? score : '—'}</div>
                    </div>
                )
            })}
        </div>
    )
}
