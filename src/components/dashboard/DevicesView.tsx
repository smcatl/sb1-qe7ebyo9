import React, { useState } from 'react';
import { Wifi, Activity, Users, AlertTriangle, BarChart2 } from 'lucide-react';
import DateRangeFilter from './DateRangeFilter';

interface DeviceStats {
  id: string;
  device_id: string;
  location: string;
  status: string;
  sessions: number;
  users: number;
  rejects: number;
  dataTransferred: number;
  lastActive: string;
}

function DevicesView() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data - replace with actual data from your API
  const devices: DeviceStats[] = [
    {
      id: '1',
      device_id: 'MCD-10790',
      location: 'Atlanta, GA',
      status: 'active',
      sessions: 567,
      users: 234,
      rejects: 12,
      dataTransferred: 45.6,
      lastActive: '2024-02-15T10:30:00Z'
    },
    // Add more devices...
  ];

  // Calculate totals
  const totalSessions = devices.reduce((sum, device) => sum + device.sessions, 0);
  const totalUsers = devices.reduce((sum, device) => sum + device.users, 0);
  const totalRejects = devices.reduce((sum, device) => sum + device.rejects, 0);
  const totalData = devices.reduce((sum, device) => sum + device.dataTransferred, 0);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Device Count</h3>
            <Wifi className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold">{devices.length}</p>
          <p className="text-sm text-gray-400 mt-1">
            Active: {devices.filter(d => d.status === 'active').length}
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Sessions by Device</h3>
            <Activity className="h-5 w-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold">{totalSessions}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg: {(totalSessions / devices.length).toFixed(0)}/device
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Users by Device</h3>
            <Users className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold">{totalUsers}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg: {(totalUsers / devices.length).toFixed(0)}/device
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Rejects by Device</h3>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-2xl font-bold">{totalRejects}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg: {(totalRejects / devices.length).toFixed(1)}/device
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">GBs by Device</h3>
            <BarChart2 className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold">{totalData.toFixed(2)}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg: {(totalData / devices.length).toFixed(2)} GB/device
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[#1a1a1a] p-4 rounded-lg space-y-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search devices..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <DateRangeFilter
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </div>

      {/* Devices Table */}
      <div className="bg-[#1a1a1a] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#2a2a2a]">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Device ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Sessions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Users</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Rejects</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Data (GB)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {devices.map((device) => (
                <tr key={device.id} className="hover:bg-[#2a2a2a]">
                  <td className="px-6 py-4">{device.device_id}</td>
                  <td className="px-6 py-4">{device.location}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      device.status === 'active' 
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-gray-500/10 text-gray-500'
                    }`}>
                      {device.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">{device.sessions}</td>
                  <td className="px-6 py-4">{device.users}</td>
                  <td className="px-6 py-4">{device.rejects}</td>
                  <td className="px-6 py-4">{device.dataTransferred.toFixed(2)}</td>
                  <td className="px-6 py-4 text-gray-400">
                    {new Date(device.lastActive).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Activity Log */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {/* Add activity log items here */}
        </div>
      </div>
    </div>
  );
}

export default DevicesView;