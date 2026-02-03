import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { monitoringAPI } from '../../api/endpoints';
import { useWebSocket } from '../../hooks/useWebSocket';
import Card from '../../components/ui/Card';
import { Activity, Wifi, Signal, TrendingUp, AlertCircle, Zap, Router, Users, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import axios from 'axios';

const NetworkMonitor = () => {
  const [realtimeData, setRealtimeData] = useState([]);

  const { data: stats } = useQuery({
    queryKey: ['monitoring-stats'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:8080/api/monitoring/stats');
      return res.data;
    },
    refetchInterval: 5000
  });

  const { data: networks } = useQuery({
    queryKey: ['monitoring-networks'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:8080/api/monitoring/networks');
      return res.data;
    },
    refetchInterval: 5000
  });

  const { data: accessPoints } = useQuery({
    queryKey: ['monitoring-accesspoints'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:8080/api/monitoring/accesspoints');
      return res.data;
    },
    refetchInterval: 5000
  });

  const { data: alerts } = useQuery({
    queryKey: ['monitoring-alerts'],
    queryFn: async () => {
      const res = await axios.get('http://localhost:8080/api/monitoring/alerts');
      return res.data;
    },
    refetchInterval: 10000
  });

  const { data: wsData } = useWebSocket('/monitoring', {
    onMessage: (data) => {
      setRealtimeData(prev => [...prev.slice(-20), data]);
    },
    fallbackPolling: true,
    pollingFn: async () => {
      const res = await axios.get('http://localhost:8080/api/monitoring/networks');
      return res.data;
    }
  });

  const statCards = [
    { 
      label: 'Active Networks', 
      value: stats?.activeNetworks || 0, 
      total: stats?.totalNetworks || 0,
      icon: Wifi, 
      color: 'text-blue-600', 
      bgColor: 'bg-blue-100 dark:bg-blue-900'
    },
    { 
      label: 'Online Access Points', 
      value: stats?.onlineAccessPoints || 0, 
      total: stats?.totalAccessPoints || 0,
      icon: Router, 
      color: 'text-green-600', 
      bgColor: 'bg-green-100 dark:bg-green-900'
    },
    { 
      label: 'Connected Devices', 
      value: stats?.connectedDevices || 0, 
      icon: Users, 
      color: 'text-purple-600', 
      bgColor: 'bg-purple-100 dark:bg-purple-900'
    },
    { 
      label: 'Network Alerts', 
      value: alerts?.count || 0, 
      icon: AlertCircle, 
      color: 'text-orange-600', 
      bgColor: 'bg-orange-100 dark:bg-orange-900'
    }
  ];

  const performanceData = [
    { time: '00:00', latency: 25, throughput: 420, packetLoss: 0.03 },
    { time: '04:00', latency: 22, throughput: 380, packetLoss: 0.02 },
    { time: '08:00', latency: 28, throughput: 520, packetLoss: 0.04 },
    { time: '12:00', latency: 23, throughput: 480, packetLoss: 0.02 },
    { time: '16:00', latency: 26, throughput: 550, packetLoss: 0.03 },
    { time: '20:00', latency: 21, throughput: 450, packetLoss: 0.01 }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Network Monitoring</h1>
          <p className="text-gray-600 dark:text-gray-400">Real-time network performance and health</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-green-700 dark:text-green-300">Live Monitoring</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover>
              <div className="flex items-center justify-between mb-3">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">
                {stat.value}
                {stat.total && <span className="text-sm text-gray-500">/{stat.total}</span>}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-primary-600" />
            Network Latency (24h)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="latency" 
                stroke="#3b82f6" 
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            Throughput (24h)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1f2937', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="throughput" 
                stroke="#10b981" 
                fill="#10b981"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Wifi className="w-5 h-5 text-primary-600" />
            Network Status
          </h2>
          <div className="space-y-3">
            {networks?.data?.map((network, index) => (
              <motion.div
                key={network.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Wifi className="w-8 h-8 text-blue-600" />
                    {network.isActive && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800" />
                    )}
                  </div>
                  <div>
                    <p className="font-semibold">{network.ssid}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {network.connectedDevices} / {network.maxDevices} devices
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    network.isActive 
                      ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300' 
                      : 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                  }`}>
                    {network.status}
                  </span>
                  <span className="text-xs text-gray-500">{network.accessPointCount} APs</span>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Router className="w-5 h-5 text-primary-600" />
            Access Points Status
          </h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {accessPoints?.data?.map((ap, index) => (
              <motion.div
                key={ap.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-4">
                  {ap.status === 'ONLINE' ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600" />
                  )}
                  <div>
                    <p className="font-semibold">{ap.deviceName}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {ap.building} - {ap.floor} {ap.room && `- ${ap.room}`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{ap.connectedDevices} devices</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    Signal: {ap.signalStrength}%
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {alerts?.data && alerts.data.length > 0 && (
        <Card>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600" />
            Network Alerts & Issues
          </h2>
          <div className="space-y-3">
            {alerts.data.map((alert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex items-start gap-4 p-4 rounded-lg border-l-4 ${
                  alert.type === 'error' 
                    ? 'bg-red-50 dark:bg-red-900/20 border-red-500' 
                    : 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-500'
                }`}
              >
                <AlertCircle className={`w-5 h-5 mt-0.5 ${
                  alert.type === 'error' ? 'text-red-600' : 'text-yellow-600'
                }`} />
                <div className="flex-1">
                  <p className="font-medium">{alert.message}</p>
                  {alert.location && (
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      Location: {alert.location}
                    </p>
                  )}
                </div>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  alert.severity === 'critical' 
                    ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' 
                    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                }`}>
                  {alert.severity}
                </span>
              </motion.div>
            ))}
          </div>
        </Card>
      )}
    </motion.div>
  );
};

export default NetworkMonitor;