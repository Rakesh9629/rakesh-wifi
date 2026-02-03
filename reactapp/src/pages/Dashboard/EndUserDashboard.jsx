import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import Card from '../../components/ui/Card';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Wifi, Smartphone, Activity, TrendingUp, Lock, Unlock, User, Moon, Sun, LogOut, Signal, Check, X, Plus, MessageSquare } from 'lucide-react';
import { networkAPI, deviceAPI, feedbackAPI } from '../../api/endpoints';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const EndUserDashboard = () => {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const [selectedNetwork, setSelectedNetwork] = useState(null);
  const [password, setPassword] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [connectedNetwork, setConnectedNetwork] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [autoConnect, setAutoConnect] = useState(false);
  const [rememberPassword, setRememberPassword] = useState({});
  const [isDeviceModalOpen, setIsDeviceModalOpen] = useState(false);
  const [deviceFormData, setDeviceFormData] = useState({
    deviceName: '',
    macAddress: '',
    deviceType: 'LAPTOP',
    manufacturer: ''
  });
  const [deviceErrors, setDeviceErrors] = useState({});
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);
  const [feedbackFormData, setFeedbackFormData] = useState({
    userName: user?.firstName + ' ' + user?.lastName || '',
    email: user?.email || '',
    description: '',
    feedbackType: 'GENERAL_FEEDBACK',
    rating: 'GOOD'
  });
  const [feedbackErrors, setFeedbackErrors] = useState({});
  const queryClient = useQueryClient();

  const { data: networksResponse, refetch } = useQuery({
    queryKey: ['networks'],
    queryFn: networkAPI.getAll
  });

  const registerDeviceMutation = useMutation({
    mutationFn: deviceAPI.register,
    onSuccess: () => {
      toast.success('Device registered! Waiting for admin approval.');
      setIsDeviceModalOpen(false);
      setDeviceFormData({ deviceName: '', macAddress: '', deviceType: 'LAPTOP', manufacturer: '' });
      setDeviceErrors({});
    },
    onError: () => {
      toast.error('Failed to register device');
    }
  });

  const submitFeedbackMutation = useMutation({
    mutationFn: feedbackAPI.create,
    onSuccess: () => {
      toast.success('Feedback submitted successfully!');
      setIsFeedbackModalOpen(false);
      setFeedbackFormData({
        userName: user?.firstName + ' ' + user?.lastName || '',
        email: user?.email || '',
        description: '',
        feedbackType: 'GENERAL_FEEDBACK',
        rating: 'GOOD'
      });
      setFeedbackErrors({});
    },
    onError: () => {
      toast.error('Failed to submit feedback');
    }
  });

  const networks = networksResponse?.data?.data || [];

  useEffect(() => {
    const savedConnection = localStorage.getItem('connectedNetwork');
    const savedPasswords = localStorage.getItem('savedPasswords');
    const autoConnectEnabled = localStorage.getItem('autoConnect') === 'true';
    
    if (savedConnection) {
      setConnectedNetwork(JSON.parse(savedConnection));
    }
    if (savedPasswords) {
      setRememberPassword(JSON.parse(savedPasswords));
    }
    setAutoConnect(autoConnectEnabled);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      refetch();
    }, 5000);
    return () => clearInterval(interval);
  }, [refetch]);

  const handleConnect = (network) => {
    if (network.securityType === 'OPEN') {
      setConnectedNetwork(network);
      localStorage.setItem('connectedNetwork', JSON.stringify(network));
      toast.success(
        <div className="flex items-center gap-2">
          <Check className="w-5 h-5 text-green-500" />
          <span>Connected to {network.ssid}</span>
        </div>
      );
    } else {
      if (rememberPassword[network.id]) {
        setConnectedNetwork(network);
        localStorage.setItem('connectedNetwork', JSON.stringify(network));
        toast.success(
          <div className="flex items-center gap-2">
            <Check className="w-5 h-5 text-green-500" />
            <span>Connected to {network.ssid}</span>
          </div>
        );
      } else {
        setSelectedNetwork(network);
        setIsModalOpen(true);
      }
    }
  };

  const handlePasswordSubmit = () => {
    if (!password) {
      toast.error('Please enter password');
      return;
    }
    
    if (rememberPassword[selectedNetwork.id]) {
      const saved = { ...rememberPassword, [selectedNetwork.id]: password };
      setRememberPassword(saved);
      localStorage.setItem('savedPasswords', JSON.stringify(saved));
    }
    
    setConnectedNetwork(selectedNetwork);
    localStorage.setItem('connectedNetwork', JSON.stringify(selectedNetwork));
    toast.success(
      <div className="flex items-center gap-2">
        <Check className="w-5 h-5 text-green-500" />
        <span>Connected to {selectedNetwork.ssid}</span>
      </div>
    );
    setIsModalOpen(false);
    setPassword('');
    setSelectedNetwork(null);
  };

  const handleDisconnect = () => {
    toast.success(
      <div className="flex items-center gap-2">
        <X className="w-5 h-5 text-red-500" />
        <span>Disconnected from {connectedNetwork.ssid}</span>
      </div>
    );
    setConnectedNetwork(null);
    localStorage.removeItem('connectedNetwork');
  };

  const handleForgotPassword = () => {
    toast.info('Please contact your network administrator for password reset');
    setIsModalOpen(false);
  };

  const toggleAutoConnect = () => {
    const newValue = !autoConnect;
    setAutoConnect(newValue);
    localStorage.setItem('autoConnect', newValue.toString());
    toast.success(`Auto-connect ${newValue ? 'enabled' : 'disabled'}`);
  };

  const validateDevice = () => {
    const newErrors = {};
    if (!deviceFormData.deviceName) newErrors.deviceName = 'Device name is required';
    if (!deviceFormData.macAddress) {
      newErrors.macAddress = 'MAC address is required';
    } else if (!/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(deviceFormData.macAddress)) {
      newErrors.macAddress = 'Invalid MAC address format (XX:XX:XX:XX:XX:XX)';
    }
    setDeviceErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDeviceSubmit = (e) => {
    e.preventDefault();
    if (!validateDevice()) return;
    registerDeviceMutation.mutate(deviceFormData);
  };

  const validateFeedback = () => {
    const newErrors = {};
    if (!feedbackFormData.description || feedbackFormData.description.trim().length < 10) {
      newErrors.description = 'Please provide at least 10 characters';
    }
    setFeedbackErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!validateFeedback()) return;
    submitFeedbackMutation.mutate(feedbackFormData);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getSignalStrength = () => {
    const strength = Math.floor(Math.random() * 30) + 70;
    if (strength >= 80) return { label: 'Excellent', color: 'text-green-600' };
    if (strength >= 60) return { label: 'Good', color: 'text-blue-600' };
    if (strength >= 40) return { label: 'Fair', color: 'text-yellow-600' };
    return { label: 'Weak', color: 'text-red-600' };
  };

  const stats = [
    { label: 'Available Networks', value: networks?.length || 0, icon: Wifi, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900' },
    { label: 'My Devices', value: '3', icon: Smartphone, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900' },
    { label: 'Data Usage', value: '2.4 GB', icon: Activity, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900' },
    { label: 'Connection Status', value: connectedNetwork ? 'Connected' : 'Disconnected', icon: TrendingUp, color: connectedNetwork ? 'text-green-600' : 'text-gray-600', bgColor: connectedNetwork ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-900' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white dark:bg-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700 sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">WiFi Manager</h1>
                <p className="text-xs text-gray-600 dark:text-gray-400">User Portal</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowThemeMenu(!showThemeMenu)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  {theme === 'dark' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </button>

                <AnimatePresence>
                  {showThemeMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50"
                    >
                      <button
                        onClick={() => { setTheme('light'); setShowThemeMenu(false); }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                      >
                        <Sun className="w-4 h-4" />
                        Light
                      </button>
                      <button
                        onClick={() => { setTheme('dark'); setShowThemeMenu(false); }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                      >
                        <Moon className="w-4 h-4" />
                        Dark
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-3 p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center text-white font-bold">
                    {user?.firstName?.[0]}{user?.lastName?.[0]}
                  </div>
                </button>

                <AnimatePresence>
                  {showProfileMenu && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 py-2 z-50"
                    >
                      <button
                        onClick={() => { navigate('/profile'); setShowProfileMenu(false); }}
                        className="w-full px-4 py-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center gap-2"
                      >
                        <User className="w-4 h-4" />
                        Profile
                      </button>
                      <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
                      <button
                        onClick={handleLogout}
                        className="w-full px-4 py-2 text-left hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 flex items-center gap-2"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </motion.nav>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.firstName}!</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage your network connections</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, scale: 0.9, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              transition={{ delay: index * 0.1, type: 'spring' }}
            >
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Auto-Connect</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Automatically connect to saved networks</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={autoConnect} onChange={toggleAutoConnect} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Register Device</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Add your device for network access</p>
                </div>
                <Button size="sm" onClick={() => setIsDeviceModalOpen(true)}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold mb-1">Send Feedback</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Share your experience or report issues</p>
              </div>
              <Button onClick={() => setIsFeedbackModalOpen(true)}>
                <MessageSquare className="w-4 h-4 mr-2" />
                Give Feedback
              </Button>
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <h2 className="text-xl font-semibold mb-4">Available Networks</h2>
            <div className="space-y-3">
              {networks?.map((network, index) => {
                const signal = getSignalStrength();
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="p-4 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-700 rounded-xl hover:shadow-lg transition-all border border-gray-200 dark:border-gray-600"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <Wifi className={`w-8 h-8 ${connectedNetwork?.id === network.id ? 'text-green-600' : 'text-blue-600'}`} />
                          {connectedNetwork?.id === network.id && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full"
                            />
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-lg flex items-center gap-2">
                            {network.ssid}
                            {network.securityType === 'OPEN' ? 
                              <Unlock className="w-4 h-4 text-green-500" /> : 
                              <Lock className="w-4 h-4 text-gray-400" />
                            }
                          </p>
                          <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                            <span className="flex items-center gap-1">
                              <Signal className={`w-4 h-4 ${signal.color}`} />
                              {signal.label}
                            </span>
                            <span>•</span>
                            <span>{network.securityType}</span>
                            <span>•</span>
                            <span>Ch {network.channel}</span>
                          </div>
                        </div>
                      </div>
                      {connectedNetwork?.id === network.id ? (
                        <Button variant="danger" size="sm" onClick={handleDisconnect}>
                          <X className="w-4 h-4 mr-1" />
                          Disconnect
                        </Button>
                      ) : (
                        <Button size="sm" onClick={() => handleConnect(network)}>
                          <Check className="w-4 h-4 mr-1" />
                          Connect
                        </Button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </Card>
        </motion.div>
      </div>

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
        <div className="space-y-4">
          <Input
            id="password"
            type="password"
            label="Network Password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberPassword[selectedNetwork?.id] || false}
                onChange={(e) => setRememberPassword({ ...rememberPassword, [selectedNetwork?.id]: e.target.checked })}
                className="rounded"
              />
              <span className="text-sm">Remember password</span>
            </label>
            <button
              onClick={handleForgotPassword}
              className="text-sm text-primary-600 hover:underline"
            >
              Forgot password?
            </button>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={isDeviceModalOpen}
        onClose={() => {
          setIsDeviceModalOpen(false);
          setDeviceFormData({ deviceName: '', macAddress: '', deviceType: 'LAPTOP', manufacturer: '' });
          setDeviceErrors({});
        }}
        title="Register New Device"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsDeviceModalOpen(false)}>Cancel</Button>
            <Button onClick={handleDeviceSubmit} loading={registerDeviceMutation.isPending}>Register</Button>
          </>
        }
      >
        <form onSubmit={handleDeviceSubmit} className="space-y-4">
          <Input
            id="deviceName"
            label="Device Name"
            placeholder="My iPhone"
            value={deviceFormData.deviceName}
            onChange={(e) => setDeviceFormData({ ...deviceFormData, deviceName: e.target.value })}
            error={deviceErrors.deviceName}
            required
          />
          <Input
            id="macAddress"
            label="MAC Address"
            placeholder="AA:BB:CC:DD:EE:FF"
            value={deviceFormData.macAddress}
            onChange={(e) => setDeviceFormData({ ...deviceFormData, macAddress: e.target.value })}
            error={deviceErrors.macAddress}
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2">
              Device Type <span className="text-red-500">*</span>
            </label>
            <select
              className="input"
              value={deviceFormData.deviceType}
              onChange={(e) => setDeviceFormData({ ...deviceFormData, deviceType: e.target.value })}
            >
              <option value="LAPTOP">Laptop</option>
              <option value="SMARTPHONE">Smartphone</option>
              <option value="TABLET">Tablet</option>
              <option value="IOT">IoT Device</option>
              <option value="OTHER">Other</option>
            </select>
          </div>
          <Input
            id="manufacturer"
            label="Manufacturer"
            placeholder="Apple, Dell, Samsung..."
            value={deviceFormData.manufacturer}
            onChange={(e) => setDeviceFormData({ ...deviceFormData, manufacturer: e.target.value })}
          />
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>Note:</strong> Your device will be pending until an administrator approves it.
            </p>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={isFeedbackModalOpen}
        onClose={() => {
          setIsFeedbackModalOpen(false);
          setFeedbackFormData({
            userName: user?.firstName + ' ' + user?.lastName || '',
            email: user?.email || '',
            description: '',
            feedbackType: 'GENERAL_FEEDBACK',
            rating: 'GOOD'
          });
          setFeedbackErrors({});
        }}
        title="Submit Feedback"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsFeedbackModalOpen(false)}>Cancel</Button>
            <Button onClick={handleFeedbackSubmit} loading={submitFeedbackMutation.isPending}>Submit</Button>
          </>
        }
      >
        <form onSubmit={handleFeedbackSubmit} className="space-y-4">
          <Input
            id="userName"
            label="Your Name"
            value={feedbackFormData.userName}
            onChange={(e) => setFeedbackFormData({ ...feedbackFormData, userName: e.target.value })}
            required
            disabled
          />
          <Input
            id="email"
            type="email"
            label="Email"
            value={feedbackFormData.email}
            onChange={(e) => setFeedbackFormData({ ...feedbackFormData, email: e.target.value })}
            required
            disabled
          />
          <div>
            <label className="block text-sm font-medium mb-2">
              Feedback Type <span className="text-red-500">*</span>
            </label>
            <select
              className="input"
              value={feedbackFormData.feedbackType}
              onChange={(e) => setFeedbackFormData({ ...feedbackFormData, feedbackType: e.target.value })}
            >
              <option value="GENERAL_FEEDBACK">General Feedback</option>
              <option value="BUG_REPORT">Bug Report</option>
              <option value="FEATURE_REQUEST">Feature Request</option>
              <option value="NETWORK_ISSUE">Network Issue</option>
              <option value="PERFORMANCE_ISSUE">Performance Issue</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Rating <span className="text-red-500">*</span>
            </label>
            <select
              className="input"
              value={feedbackFormData.rating}
              onChange={(e) => setFeedbackFormData({ ...feedbackFormData, rating: e.target.value })}
            >
              <option value="EXCELLENT">⭐⭐⭐⭐⭐ Excellent</option>
              <option value="GOOD">⭐⭐⭐⭐ Good</option>
              <option value="AVERAGE">⭐⭐⭐ Average</option>
              <option value="POOR">⭐⭐ Poor</option>
              <option value="VERY_POOR">⭐ Very Poor</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              className="input min-h-[120px]"
              placeholder="Please describe your feedback in detail..."
              value={feedbackFormData.description}
              onChange={(e) => setFeedbackFormData({ ...feedbackFormData, description: e.target.value })}
              required
            />
            {feedbackErrors.description && (
              <p className="text-red-500 text-sm mt-1">{feedbackErrors.description}</p>
            )}
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default EndUserDashboard;
