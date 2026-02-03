import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { adminAPI } from '../../api/endpoints';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import toast from 'react-hot-toast';
import { Mail, Calendar, Phone, Briefcase, User, Shield, Trash2, CheckCircle, XCircle, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const UserManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'END_USER'
  });

  const queryClient = useQueryClient();

  const { data: users, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: adminAPI.getUsers
  });

  console.log('Users data:', users);
  console.log('Is loading:', isLoading);
  console.log('Error:', error);

  const createMutation = useMutation({
    mutationFn: adminAPI.createUser,
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);
      toast.success('User created successfully');
      setIsModalOpen(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        role: 'END_USER'
      });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || 'Failed to create user');
      console.error('Create user error:', error);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: adminAPI.deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);
      toast.success('User deleted successfully');
    }
  });

  const toggleStatusMutation = useMutation({
    mutationFn: adminAPI.toggleStatus,
    onSuccess: () => {
      queryClient.invalidateQueries(['users']);
      toast.success('User status updated');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting form data:', formData);
    createMutation.mutate(formData);
  };

  const getRoleBadgeColor = (role) => {
    const colors = {
      ADMIN: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      NETWORK_MANAGER: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      IT_SUPPORT: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      SECURITY_OFFICER: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200',
      NETWORK_TECH: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
      END_USER: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6 p-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">User Management</h1>
          <p className="text-gray-600 dark:text-gray-400">View and manage all system users</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="w-5 h-5" />
          Add User
        </Button>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-64">Loading users...</div>
      ) : !users?.data || users.data.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No users found in the database.</p>
          <p className="text-gray-400 text-sm mt-2">Click "Add User" to create your first user.</p>
        </div>
      ) : (
        <div>
          <p className="text-gray-600 mb-4">Total Users: {users.data.length}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {users.data.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="relative overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full" />
                  
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                      {user.firstName?.[0]}{user.lastName?.[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-lg truncate">{user.firstName} {user.lastName}</h3>
                      <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                        {user.role?.replace('_', ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <User className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{user.username || 'N/A'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{user.email}</span>
                    </div>
                    {user.employeeId && (
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Shield className="w-4 h-4 flex-shrink-0" />
                        <span>ID: {user.employeeId}</span>
                      </div>
                    )}
                    {user.department && (
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Briefcase className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{user.department}</span>
                      </div>
                    )}
                    {user.phoneNumber && (
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Phone className="w-4 h-4 flex-shrink-0" />
                        <span>{user.phoneNumber}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                      <Calendar className="w-4 h-4 flex-shrink-0" />
                      <span>Joined {new Date(user.createdDate).toLocaleDateString()}</span>
                    </div>
                    {user.lastLogin && (
                      <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
                        <Calendar className="w-4 h-4 flex-shrink-0" />
                        <span>Last login: {new Date(user.lastLogin).toLocaleDateString()}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2">
                      {user.active ? (
                        <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                          <CheckCircle className="w-4 h-4" />
                          Active
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-red-600 dark:text-red-400">
                          <XCircle className="w-4 h-4" />
                          Inactive
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <Button 
                      variant={user.active ? "secondary" : "primary"}
                      size="sm" 
                      className="flex-1"
                      onClick={() => toggleStatusMutation.mutate(user.id)}
                      loading={toggleStatusMutation.isPending}
                    >
                      {user.active ? 'Deactivate' : 'Activate'}
                    </Button>
                    <Button 
                      variant="danger" 
                      size="sm"
                      onClick={() => {
                        if (confirm(`Delete user ${user.firstName} ${user.lastName}?`)) {
                          deleteMutation.mutate(user.id);
                        }
                      }}
                      loading={deleteMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New User"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSubmit} loading={createMutation.isPending}>Create User</Button>
          </>
        }
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="First Name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
            />
            <Input
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
            />
          </div>
          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <Input
            label="Password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
          <div>
            <label className="block text-sm font-medium mb-2">Role *</label>
            <select
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:border-gray-600"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            >
              <option value="END_USER">End User</option>
              <option value="ADMIN">Administrator</option>
            </select>
          </div>
        </form>
      </Modal>
    </motion.div>
  );
};

export default UserManagement;