import { useState } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import toast from 'react-hot-toast'

export default function Settings() {
  const { user } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()
  const { language, changeLanguage } = useLanguage()
  const [messName, setMessName] = useState(user?.messName || '')
  const [logo, setLogo] = useState(null)

  const updateMessName = async () => {
    await api.put('/settings/mess-name', { messName })
    toast.success('Mess name updated')
  }

  const uploadLogo = async (e) => {
    const file = e.target.files[0]
    const fd = new FormData()
    fd.append('logo', file)
    await api.post('/settings/logo', fd)
    toast.success('Logo uploaded')
  }

  const logoutAll = async () => {
    await api.post('/settings/logout-all')
    toast.success('Logged out from all devices')
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-lg mx-auto space-y-6">
      <div><h3 className="font-bold">Dark Mode</h3><button onClick={toggleDarkMode} className="bg-gray-200 dark:bg-gray-700 p-2 rounded">{darkMode ? 'Switch to Light' : 'Switch to Dark'}</button></div>
      <div><h3 className="font-bold">Language</h3><select value={language} onChange={e=>changeLanguage(e.target.value)} className="p-2 border rounded"><option value="en">English</option><option value="bn">বাংলা</option></select></div>
      <div><h3 className="font-bold">Mess Name</h3><input type="text" value={messName} onChange={e=>setMessName(e.target.value)} className="p-2 border rounded w-full" /><button onClick={updateMessName} className="mt-2 bg-blue-500 text-white px-4 py-1 rounded">Update</button></div>
      <div><h3 className="font-bold">Mess Logo</h3><input type="file" accept="image/*" onChange={uploadLogo} /></div>
      <div><h3 className="font-bold">Security</h3><button onClick={logoutAll} className="bg-red-500 text-white px-4 py-2 rounded">Logout from all devices</button></div>
    </div>
  )
}