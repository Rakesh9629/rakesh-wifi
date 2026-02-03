import { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, Wifi, Activity, Download } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('7days');

  const usageData = [
    { date: 'Mon', usage: 45, users: 120 },
    { date: 'Tue', usage: 52, users: 135 },
    { date: 'Wed', usage: 48, users: 128 },
    { date: 'Thu', usage: 61, users: 145 },
    { date: 'Fri', usage: 55, users: 140 },
    { date: 'Sat', usage: 38, users: 95 },
    { date: 'Sun', usage: 42, users: 105 }
  ];

  const deviceData = [
    { name: 'Laptops', value: 45, color: '#3b82f6' },
    { name: 'Smartphones', value: 35, color: '#10b981' },
    { name: 'Tablets', value: 15, color: '#f59e0b' },
    { name: 'IoT', value: 5, color: '#ef4444' }
  ];

  const networkData = [
    { network: 'Corporate', bandwidth: 850, users: 145 },
    { network: 'Guest', bandwidth: 320, users: 45 },
    { network: 'Conference', bandwidth: 180, users: 25 }
  ];

  const stats = [
    { label: 'Total Users', value: '215', icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900' },
    { label: 'Active Networks', value: '8', icon: Wifi, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900' },
    { label: 'Avg Bandwidth', value: '1.2 Gbps', icon: Activity, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900' },
    { label: 'Data Usage', value: '2.4 TB', icon: TrendingUp, color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900' }
  ];

  const handleExport = () => {
    const csvContent = [
      ['Network Analytics Report'],
      ['Generated:', new Date().toLocaleString()],
      ['Time Range:', timeRange],
      [''],
      ['Statistics'],
      ['Metric', 'Value'],
      ...stats.map(s => [s.label, s.value]),
      [''],
      ['Daily Usage'],
      ['Date', 'Usage (GB)', 'Users'],
      ...usageData.map(d => [d.date, d.usage, d.users]),
      [''],
      ['Device Distribution'],
      ['Device Type', 'Count'],
      ...deviceData.map(d => [d.name, d.value]),
      [''],
      ['Network Performance'],
      ['Network', 'Bandwidth (Mbps)', 'Users'],
      ...networkData.map(n => [n.network, n.bandwidth, n.users])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `network-analytics-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Network Analytics</h1>
              <p className="text-gray-600 dark:text-gray-400">Monitor usage and performance metrics</p>
            </div>
            <div className="flex gap-3">
              <select value={timeRange} onChange={(e) => setTimeRange(e.target.value)} className="input">
                <option value="24hours">Last 24 Hours</option>
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
                <option value="90days">Last 90 Days</option>
              </select>
              <Button variant="secondary" onClick={handleExport}>
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div key={index} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }}>
              <Card hover>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <Card>
            <h2 className="text-xl font-bold mb-4">Network Usage Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="usage" stroke="#3b82f6" strokeWidth={2} name="Usage (GB)" />
                <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={2} name="Active Users" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h2 className="text-xl font-bold mb-4">Device Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={deviceData} cx="50%" cy="50%" labelLine={false} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} outerRadius={100} fill="#8884d8" dataKey="value">
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card>
          <h2 className="text-xl font-bold mb-4">Network Performance</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={networkData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="network" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="bandwidth" fill="#3b82f6" name="Bandwidth (Mbps)" />
              <Bar dataKey="users" fill="#10b981" name="Users" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;
