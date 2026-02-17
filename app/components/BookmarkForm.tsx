'use client'

import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function BookmarkForm() {
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  const addBookmark = async () => {
    if (!title || !url) return

    const {
      data: { user },
    } = await supabase.auth.getUser()

    await supabase.from('bookmarks').insert([
      {
        title,
        url,
        user_id: user?.id,
      },
    ])

    setTitle('')
    setUrl('')
  }

  return (
    <div className="bg-white p-4 rounded-2xl shadow space-y-3">
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <input
        placeholder="URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <button
        onClick={addBookmark}
        className="bg-black text-white px-4 py-2 hover:bg-gray-600 rounded-xl"
      >
        Add Bookmark
      </button>
    </div>
  )
}
