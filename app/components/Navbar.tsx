'use client'

import { supabase } from '../lib/supabaseClient'
import { useRouter } from 'next/navigation'

export default function Navbar() {
  const router = useRouter()

  const logout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  return (
    <div className="bg-white shadow p-4 flex justify-between">
      <h1 className="font-bold text-lg">Smart Bookmarks</h1>

      <button
        onClick={logout}
        className="text-red-500 font-semibold"
      >
        Logout
      </button>
    </div>
  )
}
