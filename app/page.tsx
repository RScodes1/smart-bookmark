'use client'

import { supabase } from './lib/supabaseClient'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
      const checkUser = async () => {
    const { data } = await supabase.auth.getSession()

    if (data.session) {
      router.push('/dashboard')
    }
  }

  
    checkUser()
  }, [])


  const loginWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    })
  }

  return (
    <main className="flex h-screen items-center justify-center">
      <button
        onClick={loginWithGoogle}
        className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-80"
      >
        Login with Google
      </button>
    </main>
  )
}
