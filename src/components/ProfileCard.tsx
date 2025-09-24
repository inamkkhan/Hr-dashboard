import React, { useEffect, useState } from 'react'
import type { Dispatch, SetStateAction } from 'react'

type Profile = {
    name?: string
    role?: string
    department?: string
    phone?: string
    avatar?: string
}

type Props = {
    profile: Profile | null
    onUpdate: Dispatch<SetStateAction<Profile | null>> | ((p: Profile) => void)
}

export default function ProfileCard({ profile, onUpdate }: Props) {
    const [edit, setEdit] = useState(false)
    const [form, setForm] = useState({ name: '', phone: '', department: '' })
    const [msg, setMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null)

    useEffect(() => {
        if (profile) {
            setForm({
                name: profile.name ?? '',
                phone: profile.phone ?? '',
                department: profile.department ?? ''
            })
        }
    }, [profile])

    if (!profile) {
        return (
            <div className="card">
                <div style={{ padding: 12 }}>Loading profile...</div>
            </div>
        )
    }

    function callOnUpdate(updated: Profile) {
        try {
            ; (onUpdate as (p: Profile) => void)(updated)
        } catch {
            try {
                ; (onUpdate as Dispatch<SetStateAction<Profile | null>>)(prev => ({ ...(prev ?? {}), ...updated }))
            } catch (err) {
                console.error('onUpdate failed', err)
            }
        }
    }

    function save() {
        if (!form.name.trim() || !form.phone.trim() || !form.department.trim()) {
            setMsg({ type: 'error', text: 'Please fill all fields' })
            return
        }
        if (!/^\d+$/.test(form.phone)) {
            setMsg({ type: 'error', text: 'Phone must be digits only' })
            return
        }

        const updated: Profile = { ...profile, ...form }
        callOnUpdate(updated)
        setMsg({ type: 'success', text: 'Profile updated' })
        setEdit(false)
        setTimeout(() => setMsg(null), 2000)
    }

    return (
        <div className="card">
            <div className="profile-head" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                <div className="avatar" style={{ width: 64, height: 64, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, background: '#eef' }}>
                    {profile.avatar ?? '👤'}
                </div>

                <div style={{ flex: 1 }}>
                    <div className="name" style={{ fontWeight: 700 }}>{profile.name ?? '—'}</div>
                    <div className="muted" style={{ color: '#666', fontSize: 13 }}>
                        {profile.role ?? '—'} • {profile.department ?? '—'}
                    </div>
                    <div className="muted" style={{ color: '#666', fontSize: 13 }}>{profile.phone ?? '—'}</div>
                </div>
            </div>

            <hr style={{ border: 0, borderTop: '1px solid #f0f0f0', margin: '12px 0' }} />

            {edit ? (
                <>
                    <div style={{ marginTop: 8 }}>
                        <label style={{ fontSize: 13, display: 'block', marginBottom: 6 }}>Name</label>
                        <input
                            value={form.name}
                            onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
                            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}
                            aria-label="Name"
                        />
                    </div>

                    <div style={{ marginTop: 8 }}>
                        <label style={{ fontSize: 13, display: 'block', marginBottom: 6 }}>Phone</label>
                        <input
                            value={form.phone}
                            onChange={e => setForm(prev => ({ ...prev, phone: e.target.value }))}
                            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}
                            aria-label="Phone"
                        />
                    </div>

                    <div style={{ marginTop: 8 }}>
                        <label style={{ fontSize: 13, display: 'block', marginBottom: 6 }}>Department</label>
                        <input
                            value={form.department}
                            onChange={e => setForm(prev => ({ ...prev, department: e.target.value }))}
                            style={{ padding: '8px 10px', borderRadius: 6, border: '1px solid #ddd', width: '100%' }}
                            aria-label="Department"
                        />
                    </div>

                    <div style={{ marginTop: 10 }}>
                        <button className="btn-primary" onClick={save} style={{ padding: '8px 12px', borderRadius: 6, background: '#2563eb', color: '#fff', border: 'none', marginRight: 8 }}>
                            Save
                        </button>
                        <button className="btn-alt" onClick={() => { setEdit(false); setForm({ name: profile.name ?? '', phone: profile.phone ?? '', department: profile.department ?? '' }) }} style={{ padding: '8px 10px', borderRadius: 6 }}>
                            Cancel
                        </button>
                    </div>

                    {msg && <div style={{ marginTop: 8, padding: 8, borderRadius: 6, background: msg.type === 'error' ? '#ffe6e6' : '#e6ffed', color: msg.type === 'error' ? '#b00000' : '#1a7f2e' }}>{msg.text}</div>}
                </>
            ) : (
                <div style={{ marginTop: 8 }}>
                    <button className="btn-primary" onClick={() => setEdit(true)} style={{ padding: '8px 12px', borderRadius: 6, background: '#2563eb', color: '#fff', border: 'none' }}>
                        Edit Profile
                    </button>
                </div>
            )}
        </div>
    )
}
