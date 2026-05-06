import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [mode, setMode] = useState('email') // 'email' or 'mobile'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [mobile, setMobile] = useState('')
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const { login, sendOtp, verifyOtp } = useAuth()
  const navigate = useNavigate()

  const handleEmailLogin = async (e) => {
    e.preventDefault()
    const success = await login(email, password)
    if (success) navigate('/')
  }

  const handleSendOtp = async () => {
    await sendOtp(mobile)
    setOtpSent(true)
  }

  const handleVerifyOtp = async () => {
    const success = await verifyOtp(mobile, otp)
    if (success) navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="bg-white dark:bg-gray-800 p-8 rounded shadow-md w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Mess Manager Login</h1>
        <div className="flex mb-4 border-b">
          <button className={`flex-1 py-2 ${mode === 'email' ? 'border-b-2 border-blue-500 font-semibold' : ''}`} onClick={() => setMode('email')}>Email</button>
          <button className={`flex-1 py-2 ${mode === 'mobile' ? 'border-b-2 border-blue-500 font-semibold' : ''}`} onClick={() => setMode('mobile')}>Mobile</button>
        </div>

        {mode === 'email' && (
          <form onSubmit={handleEmailLogin}>
            <input type="email" placeholder="Email" className="w-full p-2 mb-3 border rounded dark:bg-gray-700" value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" className="w-full p-2 mb-4 border rounded dark:bg-gray-700" value={password} onChange={e => setPassword(e.target.value)} required />
            <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">Login</button>
          </form>
        )}

        {mode === 'mobile' && (
          <div>
            {!otpSent ? (
              <div>
                <input type="tel" placeholder="Mobile Number" className="w-full p-2 mb-4 border rounded dark:bg-gray-700" value={mobile} onChange={e => setMobile(e.target.value)} required />
                <button onClick={handleSendOtp} className="w-full bg-blue-500 text-white p-2 rounded">Send OTP</button>
              </div>
            ) : (
              <div>
                <input type="text" placeholder="Enter OTP" className="w-full p-2 mb-4 border rounded dark:bg-gray-700" value={otp} onChange={e => setOtp(e.target.value)} required />
                <button onClick={handleVerifyOtp} className="w-full bg-green-500 text-white p-2 rounded">Verify & Login</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}