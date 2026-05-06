import { useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Loan() {
  const { user } = useAuth()
  const [loans, setLoans] = useState([])
  const [amount, setAmount] = useState('')
  const [reason, setReason] = useState('')
  const [dueDate, setDueDate] = useState('')

  useEffect(() => { fetchLoans() }, [])
  const fetchLoans = async () => { const res = await api.get('/loans'); setLoans(res.data) }

  const takeLoan = async () => {
    await api.post('/loans', { amount, reason, dueDate })
    toast.success('Loan taken')
    fetchLoans()
  }

  const payLoan = async (id, payAmount) => {
    await api.post(`/loans/pay/${id}`, { amount: payAmount })
    toast.success('Payment recorded')
    fetchLoans()
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h2 className="text-xl font-bold">Take Loan / Advance</h2>
        <input type="number" placeholder="Amount" className="w-full p-2 border rounded my-2" value={amount} onChange={e=>setAmount(e.target.value)} />
        <input type="text" placeholder="Reason" className="w-full p-2 border rounded my-2" value={reason} onChange={e=>setReason(e.target.value)} />
        <input type="date" className="w-full p-2 border rounded my-2" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
        <button onClick={takeLoan} className="bg-yellow-500 text-white px-4 py-2 rounded">Request Loan</button>
      </div>
      <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
        <h2 className="text-xl font-bold">My Loans</h2>
        {loans.map(l => (
          <div key={l.id} className="border p-2 my-2">
            <p>Amount: {l.amount} | Paid: {l.paidAmount} | Due: {l.amount - l.paidAmount}</p>
            <p>Reason: {l.reason} | Taken: {l.takenDate} | Due Date: {l.dueDate}</p>
            <button onClick={() => payLoan(l.id, prompt('Enter payment amount:'))} className="bg-green-500 text-white px-2 py-1 rounded">Pay</button>
          </div>
        ))}
      </div>
    </div>
  )
}