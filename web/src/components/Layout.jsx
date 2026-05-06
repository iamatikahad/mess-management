import { Outlet, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'
import { useTranslation } from 'react-i18next'
import NotificationBell from './NotificationBell'

export default function Layout() {
  const { user, logout } = useAuth()
  const { darkMode, toggleDarkMode } = useTheme()
  const { language, changeLanguage } = useLanguage()
  const { t } = useTranslation()
  const navigate = useNavigate()

  const navItems = [
    { name: t('dashboard'), path: '/' },
    { name: t('meal'), path: '/meal' },
    { name: 'Expense', path: '/expense' },
    { name: 'Payment', path: '/payment' },
    { name: 'Report', path: '/report' },
    { name: 'Chat', path: '/chat' },
    { name: 'Poll', path: '/poll' },
    { name: 'Calendar', path: '/calendar' },
    { name: 'Loan', path: '/loan' },
    { name: 'Voice', path: '/voice' },
    { name: 'Barcode', path: '/barcode' },
    { name: 'Settings', path: '/settings' },
  ]

  return (
    <div className="min-h-screen flex bg-hero-light dark:bg-hero-dark text-slate-900 dark:text-slate-100">
      {/* Sidebar */}
      <aside className="w-72 min-h-screen border-r border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-900/90 shadow-xl">
        <div className="p-6 border-b border-slate-200/80 dark:border-slate-700/80">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Mess Manager</h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{user?.messName || 'House-12'}</p>
        </div>
        <nav className="p-4 space-y-2">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        <div className="absolute bottom-0 w-72 p-6 border-t border-slate-200/80 dark:border-slate-700/80">
          <button onClick={logout} className="w-full rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-left text-rose-600 transition hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200">
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-brand-600 dark:text-brand-300">Good day, {user?.name}</p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Welcome back to your mess dashboard</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <NotificationBell />
            <button onClick={toggleDarkMode} className="inline-flex h-12 items-center justify-center rounded-2xl bg-slate-100 px-4 text-sm font-medium text-slate-800 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700">
              {darkMode ? 'Light theme' : 'Dark theme'}
            </button>
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="h-12 rounded-2xl border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-brand-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="en">English</option>
              <option value="bn">?????</option>
            </select>
            <Link to="/profile" className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-glow">
              {user?.name?.charAt(0).toUpperCase()}
            </Link>
          </div>
        </div>
        <Outlet />
      </main>
    </div>
  )
}
