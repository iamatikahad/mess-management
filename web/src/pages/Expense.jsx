import { useState, useEffect } from 'react'
import api from '../services/api'
import { useDropzone } from 'react-dropzone'
import Select from 'react-select'
import toast from 'react-hot-toast'

export default function Expense() {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('bazar')
  const [shareWith, setShareWith] = useState([])
  const [shareType, setShareType] = useState('auto')
  const [installments, setInstallments] = useState(1)
  const [isRecurring, setIsRecurring] = useState(false)
  const [recurringInterval, setRecurringInterval] = useState('monthly')
  const [file, setFile] = useState(null)
  const [members, setMembers] = useState([])

  useEffect(() => {
    api.get('/users/members').then(res => setMembers(res.data.map(m => ({ value: m.id, label: m.name }))))
  }, [])

  const { getRootProps, getInputProps } = useDropzone({ onDrop: accepted => setFile(accepted[0]) })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('title', title)
    formData.append('amount', amount)
    formData.append('category', category)
    formData.append('shareType', shareType)
    if (shareType === 'manual') formData.append('shareWith', JSON.stringify(shareWith.map(s => s.value)))
    if (installments > 1) formData.append('installment', JSON.stringify({ total: installments, paid: 0 }))
    if (isRecurring) formData.append('recurring', JSON.stringify({ isRecurring: true, interval: recurringInterval }))
    if (file) formData.append('receipt', file)
    try {
      await api.post('/expenses', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      toast.success('Expense added')
      // reset form
    } catch (err) { toast.error('Error') }
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add Expense</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" placeholder="Title" className="w-full p-2 border rounded dark:bg-gray-700" value={title} onChange={e => setTitle(e.target.value)} required />
        <input type="number" placeholder="Amount" className="w-full p-2 border rounded dark:bg-gray-700" value={amount} onChange={e => setAmount(e.target.value)} required />
        <select className="w-full p-2 border rounded dark:bg-gray-700" value={category} onChange={e => setCategory(e.target.value)}>
          <option value="bazar">Bazar</option><option value="electricity">Electricity</option><option value="gas">Gas</option>
          <option value="water">Water</option><option value="rent">Rent</option><option value="internet">Internet</option><option value="other">Other</option>
        </select>
        <div>
          <label>Share Type</label>
          <select className="ml-2 p-1 border" value={shareType} onChange={e => setShareType(e.target.value)}><option value="auto">Auto (Equal Share)</option><option value="manual">Manual Select</option></select>
        </div>
        {shareType === 'manual' && <Select isMulti options={members} value={shareWith} onChange={setShareWith} placeholder="Select members to share with" />}
        <div><label>Installments:</label> <input type="number" min="1" value={installments} onChange={e => setInstallments(parseInt(e.target.value))} className="ml-2 p-1 border w-20" /></div>
        <div><label><input type="checkbox" checked={isRecurring} onChange={e => setIsRecurring(e.target.checked)} /> Recurring Bill</label>
        {isRecurring && <select value={recurringInterval} onChange={e => setRecurringInterval(e.target.value)} className="ml-2 p-1 border"><option value="monthly">Monthly</option><option value="yearly">Yearly</option></select>}</div>
        <div {...getRootProps()} className="border-2 border-dashed p-4 text-center cursor-pointer"><input {...getInputProps()} />{file ? file.name : 'Drop receipt image or click to upload'}</div>
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Save Expense</button>
      </form>
    </div>
  )
}