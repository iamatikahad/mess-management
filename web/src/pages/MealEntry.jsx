import { useState } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function MealEntry() {
  const [entries, setEntries] = useState([{ date: '', breakfast: 0, lunch: 0, dinner: 0, guestCount: 0 }])
  const [mealOff, setMealOff] = useState(false)
  const [reason, setReason] = useState('')

  const addRow = () => setEntries([...entries, { date: '', breakfast: 0, lunch: 0, dinner: 0, guestCount: 0 }])
  const updateEntry = (idx, field, value) => {
    const newEntries = [...entries]
    newEntries[idx][field] = value
    setEntries(newEntries)
  }

  const handleBulkSubmit = async () => {
    try {
      await api.post('/meals/bulk', { entries })
      toast.success('Bulk meals saved')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Error')
    }
  }

  const handleMealOffToggle = async () => {
    await api.post('/meals/meal-off', { isOff: mealOff, reason })
    toast.success(`Meal off ${mealOff ? 'disabled' : 'enabled'}`)
    setMealOff(!mealOff)
  }

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Bulk Meal Entry</h2>
        <div className="overflow-x-auto">
          <table className="w-full border">
            <thead>
              <tr className="bg-gray-100 dark:bg-gray-700">
                <th className="p-2">Date</th>
                <th>Breakfast (0.5,1,1.5)</th>
                <th>Lunch</th>
                <th>Dinner</th>
                <th>Guest Count</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry, idx) => (
                <tr key={idx}>
                  <td><input type="date" className="p-1 border rounded dark:bg-gray-700" onChange={e => updateEntry(idx, 'date', e.target.value)} /></td>
                  <td><input type="number" step="0.5" className="p-1 border rounded w-20 dark:bg-gray-700" onChange={e => updateEntry(idx, 'breakfast', parseFloat(e.target.value))} /></td>
                  <td><input type="number" step="0.5" className="p-1 border rounded w-20 dark:bg-gray-700" onChange={e => updateEntry(idx, 'lunch', parseFloat(e.target.value))} /></td>
                  <td><input type="number" step="0.5" className="p-1 border rounded w-20 dark:bg-gray-700" onChange={e => updateEntry(idx, 'dinner', parseFloat(e.target.value))} /></td>
                  <td><input type="number" className="p-1 border rounded w-20 dark:bg-gray-700" onChange={e => updateEntry(idx, 'guestCount', parseInt(e.target.value))} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex gap-2">
          <button onClick={addRow} className="bg-blue-500 text-white px-4 py-2 rounded">+ Add Row</button>
          <button onClick={handleBulkSubmit} className="bg-green-500 text-white px-4 py-2 rounded">Save All</button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Meal Off Setting</h2>
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={mealOff} onChange={e => setMealOff(e.target.checked)} />
          Enable Meal Off
        </label>
        <input type="text" placeholder="Reason" className="mt-2 p-2 border rounded w-full dark:bg-gray-700" value={reason} onChange={e => setReason(e.target.value)} />
        <button onClick={handleMealOffToggle} className="mt-2 bg-yellow-500 text-white px-4 py-2 rounded">Apply</button>
      </div>
    </div>
  )
}