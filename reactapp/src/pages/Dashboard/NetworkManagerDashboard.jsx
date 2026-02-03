import Card from '../../components/ui/Card';
import { Wifi, Smartphone, Activity, Signal, TrendingUp, AlertCircle } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const NetworkManagerDashboard = () => {
  const stats = [
    { label: 'Managed Networks', value: '18', icon: Wifi, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900' },
    { label: 'Connected Devices', value: '847', icon: Smartphone, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900' },
    { label: 'Avg Throughput', value: '450 Mbps', icon: Activity, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900' },
    { label: 'Network Health', value: '98.5%', icon: Signal, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900' }
  ];

  const throughputData = [
    { time: '00:00', upload: 320, download: 450 },
    { time: '04:00', upload: 280, download: 380 },
    { time: '08:00', upload: 450, download: 620 },
    { time: '12:00', upload: 520, download: 720 },
    { time: '16:00', upload: 480, download: 680 },
    { time: '20:00', upload: 420, download: 580 }
  ];

  const networks = [
    { name: 'Corporate-WiFi', status: 'Active', devices: 245, channel: 6, signal: 'Excellent' },
    { name: 'Guest-Network', status: 'Active', devices: 89, channel: 11, signal: 'Good' },
    { name: 'IoT-Devices', status: 'Active', devices: 156, channel: 1, signal: 'Excellent' },
    { name: 'Conference-Room', status: 'Warning', devices: 12, channel: 6, signal: 'Fair' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold mb-2">Network Manager Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400">Monitor and manage network infrastructure</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} hover className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Network Throughput (24h)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={throughputData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Area type="monotone" dataKey="download" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
            <Area type="monotone" dataKey="upload" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
          </AreaChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Network Status</h2>
        <div className="space-y-3">
          {networks.map((network, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <Wifi className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="font-semibold">{network.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Channel {network.channel} • {network.devices} devices</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`badge ${
                  network.status === 'Active' ? 'badge-success' :
                  network.status === 'Warning' ? 'badge-warning' : 'badge-danger'
                }`}>
                  {network.status}
                </span>
                <span className="text-sm font-medium">{network.signal}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default NetworkManagerDashboard;