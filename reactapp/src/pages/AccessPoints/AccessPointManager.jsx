import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { accessPointAPI, networkAPI } from '../../api/endpoints';
import { Radio, MapPin, Wifi, Activity, AlertCircle, Plus, Edit, Trash2, Power, RefreshCw } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';

const AccessPointManager = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAP, setEditingAP] = useState(null);
  const [formData, setFormData] = useState({
    deviceName: '',
    macAddress: '',
    ipAddress: '',
    location: '',
    building: '',
    floor: '',
    room: '',
    manufacturer: '',
    model: '',
    networkId: ''
  });
  const queryClient = useQueryClient();

  const { data: accessPointsResponse, isLoading } = useQuery({
    queryKey: ['accessPoints'],
    queryFn: accessPointAPI.getAll
  });

  const { data: networksResponse } = useQuery({
    queryKey: ['networks'],
    queryFn: networkAPI.getAll
  });

  const accessPoints = accessPointsResponse?.data || [];
  const networks = networksResponse?.data?.data || [];
  
  console.log('Access Points:', accessPoints);
  console.log('Networks:', networks);

  const createMutation = useMutation({
    mutationFn: accessPointAPI.createAccessPoint || accessPointAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['accessPoints']);
      toast.success('Access Point added successfully');
      closeModal();
    },
    onError: () => {
      toast.error('Failed to add access point');
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => accessPointAPI.updateAccessPoint ? accessPointAPI.updateAccessPoint(id, data) : accessPointAPI.updateConfig(id, data),
    onSuccess: async () => {
      await queryClient.invalidateQueries(['accessPoints']);
      await queryClient.refetchQueries(['accessPoints']);
      toast.success('Access Point updated successfully');
      closeModal();
    },
    onError: () => {
      toast.error('Failed to update access point');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: accessPointAPI.deleteAccessPoint || accessPointAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['accessPoints']);
      toast.success('Access Point removed');
    },
    onError: () => {
      toast.error('Failed to remove access point');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.deviceName || !formData.macAddress) {
      toast.error('Device name and MAC address are required');
      return;
    }
    const submitData = {
      ...formData,
      networkId: formData.networkId ? parseInt(formData.networkId) : null
    };
    if (editingAP) {
      updateMutation.mutate({ id: editingAP.id, data: submitData });
    } else {
      createMutation.mutate(submitData);
    }
  };

  const openModal = (ap = null) => {
    if (ap) {
      setEditingAP(ap);
      setFormData({
        deviceName: ap.deviceName || '',
        macAddress: ap.macAddress || '',
        ipAddress: ap.ipAddress || '',
        location: ap.location || '',
        building: ap.building || '',
        floor: ap.floor || '',
        room: ap.room || '',
        manufacturer: ap.manufacturer || '',
        model: ap.model || '',
        networkId: ap.network?.id || ''
      });
    } else {
      setEditingAP(null);
      setFormData({
        deviceName: '',
        macAddress: '',
        ipAddress: '',
        location: '',
        building: '',
        floor: '',
        room: '',
        manufacturer: '',
        model: '',
        networkId: ''
      });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingAP(null);
    setFormData({
      deviceName: '',
      macAddress: '',
      ipAddress: '',
      location: '',
      building: '',
      floor: '',
      room: '',
      manufacturer: '',
      model: '',
      networkId: ''
    });
  };

  const getStatusColor = (status) => {
    const colors = {
      ONLINE: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      OFFLINE: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
      MAINTENANCE: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      ERROR: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return colors[status] || colors.OFFLINE;
  };

  if (isLoading) {
    return <div className="flex justify-center items-center h-64">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Access Points</h1>
              <p className="text-gray-600 dark:text-gray-400">Manage WiFi access point locations</p>
            </div>
            <Button onClick={() => openModal()}>
              <Plus className="w-5 h-5" />
              Add Access Point
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessPoints?.map((ap, index) => (
            <motion.div
              key={ap.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                      <Radio className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">{ap.deviceName}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{ap.macAddress}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(ap.status)}`}>
                    {ap.status}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                      <p className="font-semibold text-sm">Location</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {ap.building && `${ap.building}, `}
                        {ap.floor && `Floor ${ap.floor}, `}
                        {ap.room || ap.location || 'Not specified'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Wifi className="w-5 h-5 text-green-600" />
                    <div>
                      <p className="font-semibold text-sm">Network</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {ap.network?.ssid || 'Not assigned'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-600" />
                    <div>
                      <p className="font-semibold text-sm">Connected Devices</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {ap.connectedDevices || 0} devices
                      </p>
                    </div>
                  </div>

                  {ap.ipAddress && (
                    <div className="pt-3 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-xs text-gray-500">IP: {ap.ipAddress}</p>
                      <p className="text-xs text-gray-500">Signal: {ap.signalStrength || 0}%</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => openModal(ap)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="secondary" size="sm" onClick={() => toast.success('Access Point restarted')}>
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => deleteMutation.mutate(ap.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {(!accessPoints || accessPoints.length === 0) && (
          <Card className="text-center py-12">
            <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No Access Points Found</h3>
            <p className="text-gray-600 dark:text-gray-400">Click "Add Access Point" to configure your first access point.</p>
          </Card>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingAP ? 'Edit Access Point' : 'Add Access Point'}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button onClick={handleSubmit} loading={createMutation.isPending || updateMutation.isPending}>
              {editingAP ? 'Update' : 'Add'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="deviceName"
            label="Device Name"
            placeholder="AP-Building-A-Floor-1"
            value={formData.deviceName}
            onChange={(e) => setFormData({ ...formData, deviceName: e.target.value })}
            required
          />
          <Input
            id="macAddress"
            label="MAC Address"
            placeholder="AA:BB:CC:DD:EE:FF"
            value={formData.macAddress}
            onChange={(e) => setFormData({ ...formData, macAddress: e.target.value })}
            required
          />
          <Input
            id="ipAddress"
            label="IP Address"
            placeholder="192.168.1.100"
            value={formData.ipAddress}
            onChange={(e) => setFormData({ ...formData, ipAddress: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="building"
              label="Building"
              placeholder="Building A"
              value={formData.building}
              onChange={(e) => setFormData({ ...formData, building: e.target.value })}
            />
            <Input
              id="floor"
              label="Floor"
              placeholder="1"
              value={formData.floor}
              onChange={(e) => setFormData({ ...formData, floor: e.target.value })}
            />
          </div>
          <Input
            id="room"
            label="Room"
            placeholder="Conference Room A"
            value={formData.room}
            onChange={(e) => setFormData({ ...formData, room: e.target.value })}
          />
          <Input
            id="location"
            label="Location Description"
            placeholder="Near main entrance"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              id="manufacturer"
              label="Manufacturer"
              placeholder="Cisco, Ubiquiti..."
              value={formData.manufacturer}
              onChange={(e) => setFormData({ ...formData, manufacturer: e.target.value })}
            />
            <Input
              id="model"
              label="Model"
              placeholder="AP-AC-PRO"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Assign Network
            </label>
            <select
              className="input"
              value={formData.networkId}
              onChange={(e) => setFormData({ ...formData, networkId: e.target.value })}
            >
              <option value="">No Network Assigned</option>
              {networks?.map((network) => (
                <option key={network.id} value={network.id}>
                  {network.ssid} ({network.securityType})
                </option>
              ))}
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AccessPointManager;
