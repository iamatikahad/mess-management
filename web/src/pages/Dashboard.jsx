import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import Card from '../components/Card'
import { LineChartCard, PieChartCard, BarChartCard } from '../components/Chart'
import LoadingSpinner from '../components/LoadingSpinner'
import { useTranslation } from 'react-i18next'

export default function Dashboard() {
  const { user } = useAuth()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const { t } = useTranslation()

  useEffect(() => {
    const fetchData = async () => {
      const endpoint = user?.role === 'super_admin' ? '/dashboard/super' : '/dashboard/member'
      const res = await api.get(endpoint)
      setData(res.data)
      setLoading(false)
    }
    fetchData()
  }, [user])

  if (loading) return <LoadingSpinner />

  if (user?.role === 'super_admin') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card title="Total Members" value={data.totalMembers} icon="👥" />
        <Card title="Total Meals" value={data.totalMeals} icon="🍽️" />
        <Card title="Total Expense" value={`৳${data.totalExpense}`} icon="💰" />
        <Card title="Total Balance" value={`৳${data.totalBalance}`} icon="💳" />
        <div className="md:col-span-2">
          <LineChartCard data={data.dailyExpense} title="Daily Expense Trend" />
        </div>
        <div className="md:col-span-1">
          <PieChartCard data={data.categoryWise?.map(c => ({ name: c.category, value: c.total })) || []} title="Expense by Category" />
        </div>
        <div className="md:col-span-1">
          <BarChartCard data={data.memberMealBar?.map(m => ({ name: m.User?.name, meals: m.total })) || []} title="Meals per Member" />
        </div>
        <div className="md:col-span-4 bg-red-100 dark:bg-red-900 p-4 rounded">
          <h3 className="font-bold text-red-700 dark:text-red-200">Due Members</h3>
          {data.dueMembers?.map(m => <div key={m.id}>{m.name}: ৳{m.balance}</div>)}
        </div>
      </div>
    )
  } else {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Your Balance" value={`৳${data.balance}`} icon="💵" color={data.balance >= 0 ? 'green' : 'red'} />
        <Card title="Total Meals" value={data.totalMeal} icon="🍽️" />
        <Card title="Total Expense" value={`৳${data.totalExpense}`} icon="📉" />
        <div className="md:col-span-3">
          <LineChartCard data={data.weeklyExpense} title="Last 7 Days Expense" />
        </div>
        <div className="md:col-span-3 bg-white dark:bg-gray-800 p-4 rounded">
          <h3 className="font-bold">Announcements</h3>
          {data.announcements?.map(a => <div key={a.id} className="border-b py-2"><b>{a.title}</b><p>{a.body}</p></div>)}
        </div>
      </div>
    )
  }
}