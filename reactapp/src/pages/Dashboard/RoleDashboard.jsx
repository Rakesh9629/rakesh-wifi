import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../hooks/useAuth';
import AdminDashboardNew from './AdminDashboardNew';
import NetworkManagerDashboard from './NetworkManagerDashboard';
import SecurityOfficerDashboard from './SecurityOfficerDashboard';
import EndUserDashboard from './EndUserDashboard';
import Card from '../../components/ui/Card';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Wifi, Smartphone, Activity, TrendingUp, Lock, Unlock } from 'lucide-react';
import { networkAPI } from '../../api/endpoints';
import toast from 'react-hot-toast';

const RoleDashboard = () => {
  const { user } = useAuth();
  const [selectedNetwork, setSelectedNetwork] = useState(null);
  const [password, setPassword] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [connectedNetwork, setConnectedNetwork] = useState(null);

  const { data: networks } = useQuery({
    queryKey: ['networks'],
    queryFn: networkAPI.getAll
  });

  // Route to role-specific dashboard
  if (user?.role === 'ADMIN') return <AdminDashboardNew />;
  if (user?.role === 'NETWORK_MANAGER') return <NetworkManagerDashboard />;
  if (user?.role === 'SECURITY_OFFICER') return <SecurityOfficerDashboard />;
  if (user?.role === 'IT_SUPPORT') return <NetworkManagerDashboard />;
  if (user?.role === 'NETWORK_TECH') return <NetworkManagerDashboard />;
  
  return <EndUserDashboard />;

  const handleConnect = (network) => {
    if (network.securityType === 'OPEN') {
      setConnectedNetwork(network);
      toast.success(`Connected to ${network.ssid}`);
    } else {
      setSelectedNetwork(network);
      setIsModalOpen(true);
    }
  };

  const handlePasswordSubmit = () => {
    if (!password) {
      toast.error('Please enter password');
      return;
    }
    setConnectedNetwork(selectedNetwork);
    toast.success(`Connected to ${selectedNetwork.ssid}`);
    setIsModalOpen(false);
    setPassword('');
    setSelectedNetwork(null);
  };

  const handleDisconnect = () => {
    toast.success(`Disconnected from ${connectedNetwork.ssid}`);
    setConnectedNetwork(null);
  };

  // Default dashboard for END_USER and GUEST
  const stats = [
    { label: 'Available Networks', value: networks?.data?.length || 0, icon: Wifi, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900' },
    { label: 'My Devices', value: '3', icon: Smartphone, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900' },
    { label: 'Data Usage', value: '2.4 GB', icon: Activity, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900' },
    { label: 'Connection Quality', value: connectedNetwork ? 'Connected' : 'Not Connected', icon: TrendingUp, color: connectedNetwork ? 'text-green-600' : 'text-gray-600', bgColor: connectedNetwork ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-900' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.firstName}!</h1>
        <p className="text-gray-600 dark:text-gray-400">Here's your network overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} hover className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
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
        ))}
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Available Networks</h2>
        <div className="space-y-3">
          {networks?.data?.map((network, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-all">
              <div className="flex items-center gap-3">
                <Wifi className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold flex items-center gap-2">
                    {network.ssid}
                    {network.securityType === 'OPEN' ? <Unlock className="w-4 h-4 text-gray-400" /> : <Lock className="w-4 h-4 text-gray-400" />}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {network.securityType} • Channel {network.channel}
                  </p>
                </div>
              </div>
              {connectedNetwork?.id === network.id ? (
                <button onClick={handleDisconnect} className="btn btn-danger btn-sm">Disconnect</button>
              ) : (
                <button onClick={() => handleConnect(network)} className="btn btn-primary btn-sm">Connect</button>
              )}
            </div>
          ))}
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setPassword('');
          setSelectedNetwork(null);
        }}
        title={`Connect to ${selectedNetwork?.ssid}`}
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handlePasswordSubmit}>Connect</Button>
          </>
        }
      >
        <Input
          id="password"
          type="password"
          label="Network Password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </Modal>
    </div>
  );
};

export default RoleDashboard;