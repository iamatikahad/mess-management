import { useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import { format } from 'date-fns'

export default function Calendar() {
  const { user } = useAuth()
  const [events, setEvents] = useState([])
  const [title, setTitle] = useState('')
  const [type, setType] = useState('market')
  const [assignedTo, setAssignedTo] = useState('')
  const [date, setDate] = useState('')
  const [members, setMembers] = useState([])

  useEffect(() => {
    fetchEvents()
    api.get('/users/members').then(res => setMembers(res.data))
  }, [])

  const fetchEvents = async () => {
    const start = new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().slice(0,10)
    const end = new Date(new Date().getFullYear(), new Date().getMonth()+1, 0).toISOString().slice(0,10)
    const res = await api.get(`/calendar?start=${start}&end=${end}`)
    setEvents(res.data)
  }

  const addEvent = async () => {
    await api.post('/calendar', { title, type, assignedTo, date })
    fetchEvents()
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Mess Calendar</h2>
      {user?.role === 'super_admin' && (
        <div className="mb-6 p-4 border rounded">
          <input type="text" placeholder="Event Title" className="p-2 border rounded w-full mb-2" value={title} onChange={e=>setTitle(e.target.value)} />
          <select className="p-2 border rounded w-full mb-2" value={type} onChange={e=>setType(e.target.value)}><option value="market">Market</option><option value="cooking">Cooking</option><option value="special">Special</option></select>
          <select className="p-2 border rounded w-full mb-2" value={assignedTo} onChange={e=>setAssignedTo(e.target.value)}><option value="">Assign to...</option>{members.map(m=><option key={m.id} value={m.id}>{m.name}</option>)}</select>
          <input type="date" className="p-2 border rounded w-full mb-2" value={date} onChange={e=>setDate(e.target.value)} />
          <button onClick={addEvent} className="bg-blue-500 text-white px-4 py-2 rounded">Add Event</button>
        </div>
      )}
      <div className="space-y-2">
        {events.map(e => <div key={e.id} className="border-l-4 pl-2" style={{borderColor: e.type==='market'?'green':'orange'}}><b>{e.title}</b> - {format(new Date(e.date), 'PPP')} (Assigned: {e.assignedTo})</div>)}
      </div>
    </div>
  )
}