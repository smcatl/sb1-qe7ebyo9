import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, Settings, Activity, Shield, 
  Search, Filter, MoreVertical, UserPlus,
  CheckCircle, XCircle, AlertTriangle
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { supabase } from '../lib/supabase';

// Development configuration
const DEV_MODE = true;
const DEV_DATA = {
  users: [
    {
      id: '1',
      username: 'testuser1',
      email: 'test1@example.com',
      status: 'active',
      devices_count: 3,
      transactions_count: 15,
      last_sign_in_at: new Date().toISOString()
    },
    {
      id: '2',
      username: 'testuser2',
      email: 'test2@example.com',
      status: 'inactive',
      devices_count: 1,
      transactions_count: 5,
      last_sign_in_at: new Date().toISOString()
    }
  ]
};

function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [adminPermissions, setAdminPermissions] = useState(null);

  useEffect(() => {
    const loadAdminDashboard = async () => {
      try {
        if (DEV_MODE) {
          setUsers(DEV_DATA.users);
          setAdminPermissions({ canManageUsers: true, canManageRoles: true });
          setIsLoading(false);
          return;
        }

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
          navigate('/login');
          return;
        }

        // Check admin status
        const { data: profile } = await supabase
          .from('profiles')
          .select('role')
          .eq('id', user.id)
          .single();

        if (!profile || profile.role !== 'admin') {
          navigate('/');
          toast.error('Unauthorized access');
          return;
        }

        // Get admin permissions
        const { data: permissions } = await supabase
          .from('admin_permissions')
          .select('*')
          .eq('user_id', user.id)
          .single();

        setAdminPermissions(permissions);

        // Load users
        const { data: userData, error: userError } = await supabase
          .from('profiles')
          .select('*');

        if (userError) throw userError;
        setUsers(userData || []);
      } catch (error) {
        console.error('Error loading admin dashboard:', error);
        toast.error('Failed to load admin dashboard');
      } finally {
        setIsLoading(false);
      }
    };

    loadAdminDashboard();
  }, [navigate]);

  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || user.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-xl">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => {/* Add new admin */}}
              className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center space-x-2"
            >
              <UserPlus className="h-4 w-4" />
              <span>Add Admin</span>
            </button>
            <button
              onClick={() => {/* Open settings */}}
              className="p-2 hover:bg-[#2a2a2a] rounded-lg"
            >
              <Settings className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm text-gray-400">Total Users</h3>
              <Users className="h-5 w-5 text-blue-500" />
            </div>
            <div className="text-2xl font-bold">{users.length}</div>
          </div>

          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm text-gray-400">Active Users</h3>
              <Activity className="h-5 w-5 text-green-500" />
            </div>
            <div className="text-2xl font-bold">
              {users.filter(u => u.status === 'active').length}
            </div>
          </div>

          <div className="bg-[#1a1a1a] p-6 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm text-gray-400">Admin Users</h3>
              <Shield className="h-5 w-5 text-purple-500" />
            </div>
            <div className="text-2xl font-bold">
              {users.filter(u => u.is_admin).length}
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-[#1a1a1a] p-4 rounded-lg space-y-4">
          <div className="flex flex-wrap gap-4">
            <div className="flex-1 min-w-[200px]">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="suspended">Suspended</option>
              </select>
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-[#1a1a1a] rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#2a2a2a]">
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Devices</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Transactions</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Last Active</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2a2a2a]">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-[#2a2a2a]">
                    <td className="px-6 py-4">
                      <div>
                        <div className="font-medium">{user.username}</div>
                        <div className="text-sm text-gray-400">{user.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        user.status === 'active' 
                          ? 'bg-green-500/10 text-green-500'
                          : user.status === 'inactive'
                          ? 'bg-gray-500/10 text-gray-500'
                          : 'bg-red-500/10 text-red-500'
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {user.devices_count || 0}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {user.transactions_count || 0}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(user.last_sign_in_at).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <button className="p-1 hover:bg-[#3a3a3a] rounded">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;