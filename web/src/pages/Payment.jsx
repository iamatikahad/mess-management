import { useState, useEffect } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'
import { saveAs } from 'file-saver'

export default function Payment() {
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState('cash')
  const [transactionId, setTransactionId] = useState('')
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetchHistory()
  }, [])

  const fetchHistory = async () => {
    const res = await api.get('/payments/history')
    setHistory(res.data)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await api.post('/payments', { amount, method, transactionId })
    toast.success('Payment recorded')
    fetchHistory()
  }

  const downloadReceipt = async (id) => {
    const res = await api.get(`/payments/receipt/${id}`, { responseType: 'blob' })
    saveAs(res.data, `receipt_${id}.pdf`)
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Add Payment</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input type="number" placeholder="Amount" className="w-full p-2 border rounded" value={amount} onChange={e => setAmount(e.target.value)} required />
          <select className="w-full p-2 border rounded" value={method} onChange={e => setMethod(e.target.value)}>
            <option value="cash">Cash</option><option value="bKash">bKash</option><option value="Nagad">Nagad</option><option value="rocket">Rocket</option>
          </select>
          <input type="text" placeholder="Transaction ID (optional)" className="w-full p-2 border rounded" value={transactionId} onChange={e => setTransactionId(e.target.value)} />
          <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Submit Payment</button>
        </form>
      </div>
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Payment History</h2>
        <table className="w-full border">
          <thead><tr><th>Date</th><th>Amount</th><th>Method</th><th>Receipt</th></tr></thead>
          <tbody>
            {history.map(p => <tr key={p.id}><td>{p.date}</td><td>{p.amount}</td><td>{p.method}</td><td><button onClick={() => downloadReceipt(p.id)} className="text-blue-500">PDF</button></td></tr>)}
          </tbody>
        </table>
      </div>
    </div>
  )
}