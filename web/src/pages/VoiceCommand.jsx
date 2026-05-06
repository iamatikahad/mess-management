import { useState } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

export default function VoiceCommand() {
  const [command, setCommand] = useState('')
  const [listening, setListening] = useState(false)
  const [result, setResult] = useState(null)

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) return toast.error('Voice not supported')
    const recognition = new webkitSpeechRecognition()
    recognition.lang = 'en-US'
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript
      setCommand(transcript)
      sendCommand(transcript)
    }
    recognition.start()
    setListening(true)
  }

  const sendCommand = async (cmd) => {
    try {
      const res = await api.post('/voice', { command: cmd })
      setResult(res.data)
      toast.success('Command processed')
    } catch (err) { toast.error('Could not understand') }
  }

  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded shadow text-center max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Voice Command</h2>
      <button onClick={startListening} className="bg-blue-500 text-white px-6 py-3 rounded-full text-xl">
        🎤 {listening ? 'Listening...' : 'Click & Speak'}
      </button>
      {command && <p className="mt-4">You said: "{command}"</p>}
      {result && <pre className="mt-4 text-left bg-gray-100 dark:bg-gray-700 p-2 rounded">{JSON.stringify(result, null, 2)}</pre>}
    </div>
  )
}