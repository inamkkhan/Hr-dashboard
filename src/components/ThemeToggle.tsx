import React from 'react'

type Props = {
    theme: 'light' | 'dark'
    toggle: () => void
}

export default function ThemeToggle({ theme, toggle }: Props) {
    return (
        <button className="btn-alt" onClick={toggle}>
            {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>
    )
}
