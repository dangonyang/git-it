import { supabase } from './supabase'

const API_URL = import.meta.env.VITE_API_URL

// Calls the Go server, and includes the user's login token if they're logged in
export async function apiFetch(path: string, options: RequestInit = {}) {
    const { data } = await supabase.auth.getSession()
    const token = data.session?.access_token

    const res = await fetch(`${API_URL}${path}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options.headers,
        },
    })

    if (!res.ok) throw new Error(`API error ${res.status}`)
    return res.json()
}