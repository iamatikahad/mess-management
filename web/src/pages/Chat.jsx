import { useState, useEffect, useRef } from 'react'
import { useAuth } from '../context/AuthContext'
import { socket } from '../services/socket'

export default function Chat() {
  const { user } = useAuth()
  const [messages, setMessages] = useState([])
  const [newMsg, setNewMsg] = useState('')
  const bottomRef = useRef()

  useEffect(() => {
    socket.emit('join-mess', user.messId)
    socket.on('new-message', (data) => setMessages(prev => [...prev, data]))
    return () => socket.off('new-message')
  }, [])

  const sendMessage = () => {
    if (newMsg.trim()) {
      const msgData = { messId: user.messId, senderId: user.id, message: newMsg, timestamp: new Date() }
      socket.emit('chat-message', msgData)
      setMessages(prev => [...prev, msgData])
      setNewMsg('')
    }
  }

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  return (
    <div className="flex flex-col h-[70vh] bg-white dark:bg-gray-800 rounded shadow">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.senderId === user.id ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs p-2 rounded ${m.senderId === user.id ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>
              <b>{m.senderId === user.id ? 'You' : m.senderId}</b> : {m.message}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
      <div className="p-4 border-t dark:border-gray-700 flex gap-2">
        <input type="text" className="flex-1 p-2 border rounded dark:bg-gray-700" value={newMsg} onChange={e => setNewMsg(e.target.value)} onKeyPress={e => e.key === 'Enter' && sendMessage()} />
        <button onClick={sendMessage} className="bg-blue-500 text-white px-4 py-2 rounded">Send</button>
      </div>
    </div>
  )
}