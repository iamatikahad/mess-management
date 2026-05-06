import { createContext, useState, useContext, useEffect } from 'react'
import api from '../services/api'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`
      // Fetch user profile
      api.get('/auth/me').then(res => setUser(res.data)).catch(() => logout())
    }
    setLoading(false)
  }, [token])

  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login/email', { email, password })
      setToken(res.data.token)
      setUser(res.data.user)
      localStorage.setItem('token', res.data.token)
      api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`
      toast.success('Logged in successfully')
      return true
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed')
      return false
    }
  }

  const sendOtp = async (mobile) => {
    await api.post('/auth/login/mobile', { mobile })
    toast.success('OTP sent')
  }

  const verifyOtp = async (mobile, otp) => {
    const res = await api.post('/auth/login/mobile/verify', { mobile, otp })
    setToken(res.data.token)
    setUser(res.data.user)
    localStorage.setItem('token', res.data.token)
    api.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`
    toast.success('Logged in')
    return true
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
    delete api.defaults.headers.common['Authorization']
    toast.success('Logged out')
  }

  const value = { user, token, loading, login, sendOtp, verifyOtp, logout }
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}