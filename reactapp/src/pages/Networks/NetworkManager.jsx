import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { networkAPI } from '../../api/endpoints';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { Plus, Wifi, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

const NetworkManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNetwork, setEditingNetwork] = useState(null);
  const [formData, setFormData] = useState({
    ssid: '',
    password: '',
    channel: '',
    securityType: 'WPA2',
    maxDevices: 50,
    sessionTimeout: 3600
  });
  const [errors, setErrors] = useState({});
  const queryClient = useQueryClient();

  const { data: networksResponse, isLoading } = useQuery({
    queryKey: ['networks'],
    queryFn: networkAPI.getAll
  });

  const networks = networksResponse?.data?.data || [];

  const createMutation = useMutation({
    mutationFn: networkAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['networks']);
      toast.success('Network created successfully');
      closeModal();
    },
    onError: () => {
      toast.error('Failed to create network');
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => networkAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['networks']);
      toast.success('Network updated successfully');
      closeModal();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: networkAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['networks']);
      toast.success('Network deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete network');
    }
  });

  const validate = () => {
    const newErrors = {};
    
    if (!formData.ssid) {
      newErrors.ssid = 'SSID is required';
    } else if (formData.ssid.length < 1 || formData.ssid.length > 32) {
      newErrors.ssid = 'SSID must be 1-32 characters';
    }
    
    if (formData.securityType !== 'OPEN') {
      if (!formData.password) {
        newErrors.password = 'Password is required';
      } else if (formData.password.length < 8) {
        newErrors.password = 'Password must be at least 8 characters';
      }
    }
    
    if (!formData.channel) {
      newErrors.channel = 'Channel is required';
    } else {
      const channel = parseInt(formData.channel);
      if (isNaN(channel) || channel < 1 || channel > 165) {
        newErrors.channel = 'Channel must be between 1 and 165';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (editingNetwork) {
      updateMutation.mutate({ id: editingNetwork.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const openModal = (network = null) => {
    if (network) {
      setEditingNetwork(network);
      setFormData({
        ssid: network.ssid,
        password: '',
        channel: network.channel,
        securityType: network.securityType,
        maxDevices: network.maxDevices || 50,
        sessionTimeout: network.sessionTimeout || 3600
      });
    } else {
      setEditingNetwork(null);
      setFormData({ ssid: '', password: '', channel: '', securityType: 'WPA2', maxDevices: 50, sessionTimeout: 3600 });
    }
    setErrors({});
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingNetwork(null);
    setFormData({ ssid: '', password: '', channel: '', securityType: 'WPA2', maxDevices: 50, sessionTimeout: 3600 });
    setErrors({});
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Network Manager</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage WiFi networks and configurations</p>
        </div>
        <Button onClick={() => openModal()}>
          <Plus className="w-5 h-5" />
          Add Network
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {networks?.map((network, index) => (
          <Card key={network.id} hover>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
            >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
                  <Wifi className="w-6 h-6 text-primary-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{network.ssid}</h3>
                  <span className="badge badge-success">{network.status || 'Active'}</span>
                </div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Channel:</span>
                <span className="font-medium">{network.channel}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Security:</span>
                <span className="font-medium">{network.securityType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Devices:</span>
                <span className="font-medium">{network.connectedDevices || 0}/{network.maxDevices || 50}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Created:</span>
                <span className="font-medium text-xs">{network.createdAt ? new Date(network.createdAt).toLocaleDateString() : 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Timeout:</span>
                <span className="font-medium">{network.sessionTimeout ? `${network.sessionTimeout}s` : '3600s'}</span>
              </div>
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <Button 
                variant="secondary" 
                size="sm" 
                className="flex-1"
                onClick={() => openModal(network)}
              >
                <Edit className="w-4 h-4" />
                Edit
              </Button>
              <Button 
                variant="danger" 
                size="sm"
                onClick={() => deleteMutation.mutate(network.id)}
                loading={deleteMutation.isPending}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
            </motion.div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingNetwork ? 'Edit Network' : 'Create Network'}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>
              Cancel
            </Button>
            <Button 
              onClick={handleSubmit}
              loading={createMutation.isPending || updateMutation.isPending}
            >
              {editingNetwork ? 'Update' : 'Create'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="ssid"
            label="SSID"
            placeholder="MyWiFiNetwork"
            value={formData.ssid}
            onChange={(e) => setFormData({ ...formData, ssid: e.target.value })}
            error={errors.ssid}
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2">
              Security Type <span className="text-red-500">*</span>
            </label>
            <select
              className="input"
              value={formData.securityType}
              onChange={(e) => setFormData({ ...formData, securityType: e.target.value })}
            >
              <option value="WPA2">WPA2</option>
              <option value="WPA3">WPA3</option>
              <option value="OPEN">Open</option>
            </select>
          </div>
          {formData.securityType !== 'OPEN' && (
            <Input
              id="password"
              type="password"
              label="Password"
              placeholder="Minimum 8 characters"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              error={errors.password}
              required
            />
          )}
          <Input
            id="channel"
            type="number"
            label="Channel"
            placeholder="1-165"
            min="1"
            max="165"
            value={formData.channel}
            onChange={(e) => setFormData({ ...formData, channel: e.target.value })}
            error={errors.channel}
            required
          />
          <Input
            id="maxDevices"
            type="number"
            label="Max Devices"
            placeholder="50"
            min="1"
            value={formData.maxDevices}
            onChange={(e) => setFormData({ ...formData, maxDevices: e.target.value })}
          />
          <Input
            id="sessionTimeout"
            type="number"
            label="Session Timeout (seconds)"
            placeholder="3600"
            min="60"
            value={formData.sessionTimeout}
            onChange={(e) => setFormData({ ...formData, sessionTimeout: e.target.value })}
          />
        </form>
      </Modal>
    </div>
  );
};

export default NetworkManager;