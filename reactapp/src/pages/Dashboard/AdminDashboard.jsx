import Card from '../../components/ui/Card';
import { Users, Wifi, Shield, Activity, Settings, TrendingUp, AlertTriangle, Database } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const AdminDashboard = () => {
  const stats = [
    { label: 'Total Users', value: '156', icon: Users, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900', change: '+12%' },
    { label: 'Active Networks', value: '24', icon: Wifi, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900', change: '+5%' },
    { label: 'Security Alerts', value: '3', icon: AlertTriangle, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900', change: '-25%' },
    { label: 'System Uptime', value: '99.8%', icon: TrendingUp, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900', change: '+0.1%' }
  ];

  const networkData = [
    { name: 'Mon', users: 65, bandwidth: 450 },
    { name: 'Tue', users: 78, bandwidth: 520 },
    { name: 'Wed', users: 82, bandwidth: 580 },
    { name: 'Thu', users: 75, bandwidth: 490 },
    { name: 'Fri', users: 90, bandwidth: 650 },
    { name: 'Sat', users: 68, bandwidth: 420 },
    { name: 'Sun', users: 55, bandwidth: 380 }
  ];

  const roleDistribution = [
    { name: 'Admin', value: 5, color: '#ef4444' },
    { name: 'Network Manager', value: 12, color: '#3b82f6' },
    { name: 'IT Support', value: 25, color: '#10b981' },
    { name: 'End Users', value: 114, color: '#8b5cf6' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Complete system overview and management</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Settings className="w-5 h-5" />
          System Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} hover className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className={`text-sm font-semibold px-2 py-1 rounded-full ${
                stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
            <p className="text-3xl font-bold">{stat.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Network Usage Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={networkData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="bandwidth" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4">User Role Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roleDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {roleDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Recent System Activities</h2>
        <div className="space-y-3">
          {[
            { action: 'New user registered', user: 'john.doe@example.com', time: '2 min ago', type: 'success' },
            { action: 'Network configuration updated', user: 'admin@example.com', time: '15 min ago', type: 'info' },
            { action: 'Security alert triggered', user: 'System', time: '1 hour ago', type: 'warning' },
            { action: 'Backup completed successfully', user: 'System', time: '2 hours ago', type: 'success' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-shadow">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'success' ? 'bg-green-500' :
                  activity.type === 'warning' ? 'bg-yellow-500' :
                  activity.type === 'info' ? 'bg-blue-500' : 'bg-red-500'
                }`}></div>
                <div>
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{activity.user}</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AdminDashboard;