import Card from '../../components/ui/Card';
import { Shield, AlertTriangle, Lock, Activity, Eye, Ban } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const SecurityOfficerDashboard = () => {
  const stats = [
    { label: 'Active Threats', value: '3', icon: AlertTriangle, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900' },
    { label: 'Blocked Attempts', value: '127', icon: Ban, color: 'text-orange-600', bgColor: 'bg-orange-100 dark:bg-orange-900' },
    { label: 'Security Policies', value: '24', icon: Lock, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900' },
    { label: 'Monitored Events', value: '1.2K', icon: Eye, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900' }
  ];

  const threatData = [
    { day: 'Mon', threats: 12, blocked: 45 },
    { day: 'Tue', threats: 8, blocked: 38 },
    { day: 'Wed', threats: 15, blocked: 52 },
    { day: 'Thu', threats: 6, blocked: 31 },
    { day: 'Fri', threats: 10, blocked: 42 },
    { day: 'Sat', threats: 4, blocked: 28 },
    { day: 'Sun', threats: 3, blocked: 21 }
  ];

  const incidents = [
    { type: 'Unauthorized Access Attempt', severity: 'High', source: '192.168.1.45', time: '5 min ago', status: 'Blocked' },
    { type: 'Suspicious Traffic Pattern', severity: 'Medium', source: '10.0.0.123', time: '15 min ago', status: 'Investigating' },
    { type: 'Malware Detection', severity: 'Critical', source: '172.16.0.89', time: '1 hour ago', status: 'Quarantined' },
    { type: 'Port Scan Detected', severity: 'Low', source: '192.168.2.67', time: '2 hours ago', status: 'Logged' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Security Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">Monitor threats and security incidents</p>
        </div>
        <button className="btn btn-primary flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Security Scan
        </button>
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
        <h2 className="text-xl font-semibold mb-4">Threat Activity (7 Days)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={threatData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="day" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="threats" fill="#ef4444" />
            <Bar dataKey="blocked" fill="#f97316" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Recent Security Incidents</h2>
        <div className="space-y-3">
          {incidents.map((incident, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <AlertTriangle className={`w-6 h-6 ${
                  incident.severity === 'Critical' ? 'text-red-600' :
                  incident.severity === 'High' ? 'text-orange-600' :
                  incident.severity === 'Medium' ? 'text-yellow-600' : 'text-blue-600'
                }`} />
                <div>
                  <p className="font-semibold">{incident.type}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Source: {incident.source} • {incident.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`badge ${
                  incident.severity === 'Critical' ? 'badge-danger' :
                  incident.severity === 'High' ? 'badge-warning' :
                  incident.severity === 'Medium' ? 'badge-warning' : 'badge-success'
                }`}>
                  {incident.severity}
                </span>
                <span className="text-sm font-medium">{incident.status}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default SecurityOfficerDashboard;