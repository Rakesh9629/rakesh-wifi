import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { securityAPI } from '../../api/endpoints';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { Shield, Lock, AlertTriangle, Eye, Ban, Plus, Edit, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const SecurityCenter = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPolicy, setEditingPolicy] = useState(null);
  const [formData, setFormData] = useState({
    policyName: '',
    description: '',
    ruleType: 'FIREWALL',
    action: 'BLOCK'
  });

  const queryClient = useQueryClient();

  const { data: policies } = useQuery({
    queryKey: ['security-policies'],
    queryFn: () => securityAPI.getPolicies()
  });

  const { data: threats } = useQuery({
    queryKey: ['security-threats'],
    queryFn: () => securityAPI.getThreats()
  });

  const createMutation = useMutation({
    mutationFn: (data) => securityAPI.createPolicy(data),
    onSuccess: () => {
      queryClient.invalidateQueries(['security-policies']);
      toast.success('Security policy created');
      closeModal();
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => securityAPI.updatePolicy(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['security-policies']);
      toast.success('Security policy updated');
      closeModal();
    }
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => securityAPI.deletePolicy(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['security-policies']);
      toast.success('Security policy deleted');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingPolicy) {
      updateMutation.mutate({ id: editingPolicy.id, data: formData });
    } else {
      createMutation.mutate(formData);
    }
  };

  const openModal = (policy = null) => {
    if (policy) {
      setEditingPolicy(policy);
      setFormData({
        policyName: policy.policyName,
        description: policy.description,
        ruleType: policy.ruleType,
        action: policy.action
      });
    } else {
      setEditingPolicy(null);
      setFormData({ policyName: '', description: '', ruleType: 'FIREWALL', action: 'BLOCK' });
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingPolicy(null);
    setFormData({ policyName: '', description: '', ruleType: 'FIREWALL', action: 'BLOCK' });
  };

  const threatData = [
    { name: 'Malware', value: 12, color: '#ef4444' },
    { name: 'Phishing', value: 8, color: '#f97316' },
    { name: 'DDoS', value: 5, color: '#f59e0b' },
    { name: 'Intrusion', value: 3, color: '#eab308' }
  ];

  const weeklyThreats = [
    { day: 'Mon', blocked: 45, detected: 52 },
    { day: 'Tue', blocked: 38, detected: 42 },
    { day: 'Wed', blocked: 52, detected: 58 },
    { day: 'Thu', blocked: 31, detected: 35 },
    { day: 'Fri', blocked: 42, detected: 48 },
    { day: 'Sat', blocked: 28, detected: 32 },
    { day: 'Sun', blocked: 21, detected: 25 }
  ];

  const stats = [
    { label: 'Active Policies', value: policies?.data?.length || '0', icon: Lock, color: 'text-blue-600', bgColor: 'bg-blue-100 dark:bg-blue-900' },
    { label: 'Threats Blocked', value: '127', icon: Ban, color: 'text-red-600', bgColor: 'bg-red-100 dark:bg-red-900' },
    { label: 'Active Monitoring', value: '24/7', icon: Eye, color: 'text-green-600', bgColor: 'bg-green-100 dark:bg-green-900' },
    { label: 'Security Score', value: '98%', icon: Shield, color: 'text-purple-600', bgColor: 'bg-purple-100 dark:bg-purple-900' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Security Center</h1>
          <p className="text-gray-600 dark:text-gray-400">Manage security policies and monitor threats</p>
        </div>
        <Button onClick={() => openModal()}>
          <Plus className="w-5 h-5" />
          Add Policy
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card hover>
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
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-semibold mb-4">Threat Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={threatData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {threatData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="text-xl font-semibold mb-4">Weekly Threat Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyThreats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="detected" fill="#f59e0b" />
              <Bar dataKey="blocked" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Security Policies</h2>
        <div className="space-y-3">
          {policies?.data?.map((policy, index) => (
            <motion.div
              key={policy.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-lg hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-4">
                <Lock className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-semibold">{policy.policyName}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{policy.description}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`badge ${
                  policy.action === 'BLOCK' ? 'badge-danger' : 
                  policy.action === 'ALLOW' ? 'badge-success' : 'badge-warning'
                }`}>
                  {policy.action}
                </span>
                <Button variant="secondary" size="sm" onClick={() => openModal(policy)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button 
                  variant="danger" 
                  size="sm"
                  onClick={() => deleteMutation.mutate(policy.id)}
                  loading={deleteMutation.isPending}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={editingPolicy ? 'Edit Security Policy' : 'Create Security Policy'}
        footer={
          <>
            <Button variant="secondary" onClick={closeModal}>Cancel</Button>
            <Button 
              onClick={handleSubmit}
              loading={createMutation.isPending || updateMutation.isPending}
            >
              {editingPolicy ? 'Update' : 'Create'}
            </Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            id="policyName"
            label="Policy Name"
            placeholder="Firewall Rule 1"
            value={formData.policyName}
            onChange={(e) => setFormData({ ...formData, policyName: e.target.value })}
            required
          />
          <Input
            id="description"
            label="Description"
            placeholder="Block unauthorized access attempts"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2">Rule Type</label>
            <select
              className="input"
              value={formData.ruleType}
              onChange={(e) => setFormData({ ...formData, ruleType: e.target.value })}
            >
              <option value="FIREWALL">Firewall</option>
              <option value="IDS">Intrusion Detection</option>
              <option value="IPS">Intrusion Prevention</option>
              <option value="ANTIVIRUS">Antivirus</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Action</label>
            <select
              className="input"
              value={formData.action}
              onChange={(e) => setFormData({ ...formData, action: e.target.value })}
            >
              <option value="BLOCK">Block</option>
              <option value="ALLOW">Allow</option>
              <option value="ALERT">Alert</option>
            </select>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
};

export default SecurityCenter;