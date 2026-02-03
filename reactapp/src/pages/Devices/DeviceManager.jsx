import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { deviceAPI } from '../../api/endpoints';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { Smartphone, Plus, CheckCircle, XCircle, Clock, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const DeviceManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    deviceName: '',
    macAddress: '',
    deviceType: 'LAPTOP',
    manufacturer: ''
  });
  const [errors, setErrors] = useState({});
  const queryClient = useQueryClient();

  const { data: devicesResponse, isLoading } = useQuery({
    queryKey: ['devices'],
    queryFn: deviceAPI.getAll
  });

  const devices = devicesResponse?.data || [];

  const registerMutation = useMutation({
    mutationFn: deviceAPI.register,
    onSuccess: () => {
      queryClient.invalidateQueries(['devices']);
      toast.success('Device registered successfully');
      closeModal();
    },
    onError: () => {
      toast.error('Failed to register device');
    }
  });

  const approveMutation = useMutation({
    mutationFn: deviceAPI.approve,
    onSuccess: () => {
      queryClient.invalidateQueries(['devices']);
      toast.success('Device approved');
    },
    onError: () => {
      toast.error('Failed to approve device');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deviceAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['devices']);
      toast.success('Device removed');
    },
    onError: () => {
      toast.error('Failed to remove device');
    }
  });

  const validate = () => {
    const newErrors = {};
    if (!formData.deviceName) newErrors.deviceName = 'Device name is required';
    if (!formData.macAddress) {
      newErrors.macAddress = 'MAC address is required';
    } else if (!/^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(formData.macAddress)) {
      newErrors.macAddress = 'Invalid MAC address format (XX:XX:XX:XX:XX:XX)';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    registerMutation.mutate(formData);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({ deviceName: '', macAddress: '', deviceType: 'LAPTOP', manufacturer: '' });
    setErrors({});
  };

  const getStatusBadge = (status) => {
    const badges = {
      ACTIVE: { class: 'badge-success', icon: CheckCircle },
      PENDING: { class: 'badge-warning', icon: Clock },
      BLOCKED: { class: 'badge-danger', icon: XCircle },
      INACTIVE: { class: 'badge-secondary', icon: XCircle }
    };
    const badge = badges[status] || badges.PENDING;
    const Icon = badge.icon;
    return (
      <span className={`badge ${badge.class} flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {status}
      </span>
    );
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Device Manager</h1>
          <p className="text-gray-600 dark:text-gray-400">Register and manage network devices</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-5 h-5" />
          Register Device
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {devices?.map((device, index) => (
          <motion.div
            key={device.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/10 to-transparent rounded-bl-full" />
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-xl">
                    <Smartphone className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{device.deviceName}</h3>
                    {getStatusBadge(device.status || 'PENDING')}
                  </div>
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">MAC Address:</span>
                  <span className="font-mono font-medium">{device.macAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Type:</span>
                  <span className="font-medium">{device.deviceType}</span>
                </div>
                {device.manufacturer && (
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-400">Manufacturer:</span>
                    <span className="font-medium">{device.manufacturer}</span>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                {(device.status === 'PENDING' || device.status === 'BLOCKED' || device.status === 'INACTIVE' || !device.status) && (
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => approveMutation.mutate(device.id)}
                    loading={approveMutation.isPending}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Approve
                  </Button>
                )}
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => deleteMutation.mutate(device.id)}
                  loading={deleteMutation.isPending}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title="Register New Device"
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button onClick={handleSubmit} loading={registerMutation.isPending}>
              Register
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="deviceName"
            label="Device Name"
            placeholder="John's Laptop"
            value={formData.deviceName}
            onChange={(e) => setFormData({ ...formData, deviceName: e.target.value })}
            error={errors.deviceName}
            required
          />
          <Input
            id="macAddress"
            label="MAC Address"
            placeholder="AA:BB:CC:DD:EE:FF"
            value={formData.macAddress}
            onChange={(e) => setFormData({ ...formData, macAddress: e.target.value })}
            error={errors.macAddress}
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2">
              Device Type <span className="text-red-500">*</span>
            </label>
            <select
              className="input"
              value={formData.deviceType}
              onChange={(e) => setFormData({ ...formData, deviceType: e.target.value })}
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
            value={formData.manufacturer}
            onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
          />
        </form>
      </Modal>
    </motion.div>
  );
};

export default DeviceManager;