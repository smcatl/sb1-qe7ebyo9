import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Twitch as Switch } from 'lucide-react';
import { adminApi } from '../lib/admin';
import { toast } from 'react-hot-toast';

interface RoleToggleProps {
  userId: string;
  currentRole: string;
}

function RoleToggle({ userId, currentRole }: RoleToggleProps) {
  const navigate = useNavigate();

  const handleRoleToggle = async () => {
    try {
      const newRole = currentRole === 'admin' ? 'user' : 'admin';
      await adminApi.toggleUserRole(userId, newRole);
      
      toast.success(`Switched to ${newRole} view`);
      
      // Redirect based on new role
      if (newRole === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error toggling role:', error);
      toast.error('Failed to switch roles');
    }
  };

  return (
    <button
      onClick={handleRoleToggle}
      className="flex items-center space-x-2 px-4 py-2 bg-[#2a2a2a] hover:bg-[#3a3a3a] rounded-lg"
    >
      <Switch className="h-4 w-4" />
      <span>
        {currentRole === 'admin' ? 'Switch to User View' : 'Switch to Admin View'}
      </span>
    </button>
  );
}

export default RoleToggle;