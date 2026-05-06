import { useState, useEffect } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function NotificationBell() {
  const [announcements, setAnnouncements] = useState([])
  const [show, setShow] = useState(false)

  useEffect(() => {
    api.get('/notifications/announcements').then(res => setAnnouncements(res.data))
  }, [])

  return (
    <div className="relative">
      <button onClick={() => setShow(!show)} className="relative">
        🔔
        {announcements.length > 0 && <span className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 text-xs">{announcements.length}</span>}
      </button>
      {show && (
        <div className="absolute right-0 mt-2 w-80 bg-white dark:bg-gray-800 rounded shadow-lg z-10">
          {announcements.map(a => (
            <div key={a.id} className="p-2 border-b dark:border-gray-700">
              <h4 className="font-bold">{a.title}</h4>
              <p className="text-sm">{a.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}