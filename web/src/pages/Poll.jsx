import { useState, useEffect } from 'react'
import api from '../services/api'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Poll() {
  const { user } = useAuth()
  const [polls, setPolls] = useState([])
  const [question, setQuestion] = useState('')
  const [options, setOptions] = useState(['',''])
  const [expiresAt, setExpiresAt] = useState('')

  useEffect(() => { fetchPolls() }, [])
  const fetchPolls = async () => { const res = await api.get('/polls'); setPolls(res.data) }

  const addOption = () => setOptions([...options, ''])
  const updateOption = (idx, val) => { const newOpts = [...options]; newOpts[idx] = val; setOptions(newOpts) }

  const createPoll = async () => {
    if (user.role !== 'super_admin') return toast.error('Only admin can create polls')
    await api.post('/polls', { question, options: options.filter(o=>o).map(t=> ({text:t, votes:[]})), expiresAt })
    toast.success('Poll created')
    fetchPolls()
  }

  const vote = async (pollId, optionText) => {
    await api.post(`/polls/vote/${pollId}`, { option: optionText })
    toast.success('Voted')
    fetchPolls()
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {user?.role === 'super_admin' && (
        <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h2 className="text-xl font-bold">Create Poll</h2>
          <input type="text" placeholder="Question" className="w-full p-2 border rounded my-2" value={question} onChange={e=>setQuestion(e.target.value)} />
          {options.map((opt,i)=> <input key={i} type="text" placeholder={`Option ${i+1}`} className="w-full p-2 border rounded my-1" value={opt} onChange={e=>updateOption(i,e.target.value)} />)}
          <button onClick={addOption} className="text-blue-500">+ Add Option</button>
          <input type="datetime-local" className="w-full p-2 border rounded my-2" onChange={e=>setExpiresAt(e.target.value)} />
          <button onClick={createPoll} className="bg-blue-500 text-white px-4 py-2 rounded">Create</button>
        </div>
      )}
      {polls.map(poll => (
        <div key={poll.id} className="bg-white dark:bg-gray-800 p-4 rounded shadow">
          <h3 className="font-bold">{poll.question}</h3>
          <div className="mt-2 space-y-1">
            {poll.options.map(opt => <button key={opt.text} onClick={()=>vote(poll.id, opt.text)} className="block w-full text-left p-2 hover:bg-gray-100 dark:hover:bg-gray-700">{opt.text} ({opt.votes.length} votes)</button>)}
          </div>
        </div>
      ))}
    </div>
  )
}