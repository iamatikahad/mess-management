import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import PrivateRoute from './components/PrivateRoute'
import Layout from './components/Layout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import MealEntry from './pages/MealEntry'
import Expense from './pages/Expense'
import Payment from './pages/Payment'
import Report from './pages/Report'
import Chat from './pages/Chat'
import Poll from './pages/Poll'
import Calendar from './pages/Calendar'
import Loan from './pages/Loan'
import VoiceCommand from './pages/VoiceCommand'
import BarcodeScanner from './pages/BarcodeScanner'
import Settings from './pages/Settings'
import Profile from './pages/Profile'

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
          <Route index element={<Dashboard />} />
          <Route path="meal" element={<MealEntry />} />
          <Route path="expense" element={<Expense />} />
          <Route path="payment" element={<Payment />} />
          <Route path="report" element={<Report />} />
          <Route path="chat" element={<Chat />} />
          <Route path="poll" element={<Poll />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="loan" element={<Loan />} />
          <Route path="voice" element={<VoiceCommand />} />
          <Route path="barcode" element={<BarcodeScanner />} />
          <Route path="settings" element={<Settings />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App