'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

type Bookmark = {
  id: string
  title: string
  url: string
}

export default function BookmarkList() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([])

  useEffect(() => {

  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    if (data) setBookmarks(data)
  }


    fetchBookmarks()

    const channel = supabase
      .channel('bookmarks')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'bookmarks' 
        },(payload) => {
        console.log('Realtime event:', payload)
        fetchBookmarks()
      }
    )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  const deleteBookmark = async (id: string) => {
    await supabase.from('bookmarks').delete().eq('id', id)
  }

  return (
    <div className="space-y-3">
        <h1>Bookmarks</h1>
      {bookmarks.map((bm) => (
        <div
          key={bm.id}
          className="bg-white p-4 rounded-xl shadow flex justify-between"
        >
          <a href={bm.url} target="_blank" className="font-semibold text-white-200 hover:bg-gray-100 rounded p-1">
            {bm.title}
          </a>

          <button
            onClick={() => deleteBookmark(bm.id)}
            className="text-white-400 p-1 hover:bg-red-200"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}
