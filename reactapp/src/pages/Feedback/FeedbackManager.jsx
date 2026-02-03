import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { feedbackAPI } from '../../api/endpoints';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';
import { MessageSquare, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const FeedbackManager = () => {
  const [filter, setFilter] = useState('ALL');
  const queryClient = useQueryClient();

  const { data: feedbackResponse, isLoading } = useQuery({
    queryKey: ['feedback'],
    queryFn: feedbackAPI.getAll
  });

  const feedbacks = feedbackResponse?.data?.data || [];

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => feedbackAPI.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries(['feedback']);
      toast.success('Status updated');
    }
  });

  const deleteMutation = useMutation({
    mutationFn: feedbackAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['feedback']);
      toast.success('Feedback deleted');
    }
  });

  const getStatusBadge = (status) => {
    const badges = {
      PENDING: { class: 'bg-yellow-100 text-yellow-800', icon: Clock },
      REVIEWED: { class: 'bg-blue-100 text-blue-800', icon: AlertCircle },
      RESOLVED: { class: 'bg-green-100 text-green-800', icon: CheckCircle }
    };
    const badge = badges[status] || badges.PENDING;
    const Icon = badge.icon;
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${badge.class}`}>
        <Icon className="w-3 h-3" />
        {status}
      </span>
    );
  };

  const getRatingStars = (rating) => {
    const stars = { EXCELLENT: 5, GOOD: 4, AVERAGE: 3, POOR: 2, VERY_POOR: 1 };
    return '⭐'.repeat(stars[rating] || 0);
  };

  const filteredFeedbacks = filter === 'ALL' ? feedbacks : feedbacks.filter(f => f.status === filter);

  if (isLoading) return <div className="flex items-center justify-center h-64">Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Feedback Manager</h1>
        <p className="text-gray-600 dark:text-gray-400">View and manage user feedback</p>
      </div>

      <div className="flex gap-2">
        {['ALL', 'PENDING', 'REVIEWED', 'RESOLVED'].map((status) => (
          <Button key={status} variant={filter === status ? 'primary' : 'secondary'} size="sm" onClick={() => setFilter(status)}>
            {status}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFeedbacks.map((feedback, index) => (
          <motion.div key={feedback.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: index * 0.1 }}>
            <Card hover>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold">{feedback.userName}</h3>
                    <p className="text-sm text-gray-600">{feedback.email}</p>
                  </div>
                </div>
                {getStatusBadge(feedback.status)}
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-sm font-semibold text-gray-600">Type</p>
                  <p className="font-medium">{feedback.feedbackType.replace(/_/g, ' ')}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Rating</p>
                  <p>{getRatingStars(feedback.rating)} {feedback.rating}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600">Description</p>
                  <p className="text-sm text-gray-700 line-clamp-3">{feedback.description}</p>
                </div>
                <p className="text-xs text-gray-500">{new Date(feedback.createdAt).toLocaleString()}</p>
              </div>

              <div className="flex gap-2 mt-4 pt-4 border-t">
                {feedback.status === 'PENDING' && (
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => updateStatusMutation.mutate({ id: feedback.id, status: 'REVIEWED' })}>
                    Mark Reviewed
                  </Button>
                )}
                {feedback.status === 'REVIEWED' && (
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => updateStatusMutation.mutate({ id: feedback.id, status: 'RESOLVED' })}>
                    Mark Resolved
                  </Button>
                )}
                <Button variant="danger" size="sm" onClick={() => deleteMutation.mutate(feedback.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {filteredFeedbacks.length === 0 && (
        <Card className="text-center py-12">
          <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">No Feedback Found</h3>
        </Card>
      )}
    </div>
  );
};

export default FeedbackManager;
