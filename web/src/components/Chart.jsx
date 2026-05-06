import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend } from 'recharts'

export const LineChartCard = ({ data, title }) => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
    <h3 className="font-semibold mb-2">{title}</h3>
    <LineChart width={500} height={250} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="amount" stroke="#8884d8" />
    </LineChart>
  </div>
)

export const PieChartCard = ({ data, title }) => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
    <h3 className="font-semibold mb-2">{title}</h3>
    <PieChart width={300} height={250}>
      <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
        {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color || `#${index}${index}${index}`} />)}
      </Pie>
      <Tooltip />
    </PieChart>
  </div>
)

export const BarChartCard = ({ data, title }) => (
  <div className="bg-white dark:bg-gray-800 p-4 rounded shadow">
    <h3 className="font-semibold mb-2">{title}</h3>
    <BarChart width={400} height={250} data={data}>
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Bar dataKey="meals" fill="#82ca9d" />
    </BarChart>
  </div>
)