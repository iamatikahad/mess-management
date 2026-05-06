import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user, logout } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [pic, setPic] = useState(null)

  const updateProfile = async () => {
    if (pic) {
      const fd = new FormData()
      fd.append('pic', pic)
      await api.post('/auth/profile/pic', fd)
    }
    toast.success('Profile updated')
  }

  const deleteAccount = async () => {
    if (confirm('Are you sure? This will request admin approval.')) {
      await api.delete('/account')
      toast.success('Request sent to admin')
      logout()
    }
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">My Profile</h2>
      <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)} className="w-full p-2 border rounded mb-3" />
      <input type="file" accept="image/*" onChange={e=>setPic(e.target.files[0])} className="mb-3" />
      <button onClick={updateProfile} className="bg-blue-500 text-white px-4 py-2 rounded w-full mb-3">Update Profile</button>
      <button onClick={deleteAccount} className="bg-red-500 text-white px-4 py-2 rounded w-full">Request Account Deletion</button>
    </div>
  )
}