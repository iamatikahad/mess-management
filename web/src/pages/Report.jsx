import { useState } from 'react'
import api from '../services/api'
import { saveAs } from 'file-saver'
import toast from 'react-hot-toast'

export default function Report() {
  const [month, setMonth] = useState(new Date().getMonth())
  const [year, setYear] = useState(new Date().getFullYear())
  const [loading, setLoading] = useState(false)

  const downloadReport = async (format) => {
    setLoading(true)
    try {
      const res = await api.get(`/reports/monthly?month=${month}&year=${year}&format=${format}`, { responseType: 'blob' })
      saveAs(res.data, `monthly_report_${month+1}_${year}.${format}`)
      toast.success(`Report downloaded as ${format.toUpperCase()}`)
    } catch (err) { toast.error('Download failed') }
    setLoading(false)
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-md mx-auto text-center">
      <h2 className="text-2xl font-bold mb-4">Monthly Report</h2>
      <div className="flex gap-4 justify-center mb-6">
        <select value={month} onChange={e => setMonth(parseInt(e.target.value))} className="p-2 border rounded dark:bg-gray-700">
          {[...Array(12).keys()].map(m => <option key={m} value={m}>{new Date(0,m).toLocaleString('default',{month:'long'})}</option>)}
        </select>
        <select value={year} onChange={e => setYear(parseInt(e.target.value))} className="p-2 border rounded dark:bg-gray-700">
          {[2023,2024,2025].map(y => <option key={y}>{y}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        <button onClick={() => downloadReport('pdf')} className="bg-red-500 text-white px-4 py-2 rounded">PDF</button>
        <button onClick={() => downloadReport('xlsx')} className="bg-green-500 text-white px-4 py-2 rounded">Excel</button>
        <button onClick={() => downloadReport('csv')} className="bg-blue-500 text-white px-4 py-2 rounded">CSV</button>
      </div>
      {loading && <p className="mt-4">Generating...</p>}
    </div>
  )
}