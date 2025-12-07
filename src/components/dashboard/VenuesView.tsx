import React, { useState } from 'react';
import { MapPin, Signal, Activity, Users, AlertTriangle, BarChart2 } from 'lucide-react';
import DateRangeFilter from './DateRangeFilter';

interface VenueStats {
  id: string;
  name: string;
  location: string;
  status: string;
  sessions: number;
  users: number;
  rejects: number;
  dataTransferred: number;
  lastActive: string;
  deviceCount: number;
  activeDevices: number;
}

function VenuesView() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Mock data - replace with actual data from your API
  const venues: VenueStats[] = [
    {
      id: '1',
      name: 'Downtown Hub',
      location: 'Atlanta, GA',
      status: 'active',
      sessions: 1234,
      users: 567,
      rejects: 23,
      dataTransferred: 89.5,
      lastActive: '2024-02-15T10:30:00Z',
      deviceCount: 5,
      activeDevices: 4
    },
    {
      id: '2',
      name: 'Airport Terminal',
      location: 'Miami, FL',
      status: 'active',
      sessions: 2345,
      users: 890,
      rejects: 45,
      dataTransferred: 156.7,
      lastActive: '2024-02-15T11:45:00Z',
      deviceCount: 8,
      activeDevices: 7
    },
    {
      id: '3',
      name: 'Shopping Mall',
      location: 'Los Angeles, CA',
      status: 'active',
      sessions: 3456,
      users: 1234,
      rejects: 67,
      dataTransferred: 234.8,
      lastActive: '2024-02-15T09:15:00Z',
      deviceCount: 12,
      activeDevices: 11
    }
  ];

  // Calculate totals
  const totalSessions = venues.reduce((sum, venue) => sum + venue.sessions, 0);
  const totalUsers = venues.reduce((sum, venue) => sum + venue.users, 0);
  const totalRejects = venues.reduce((sum, venue) => sum + venue.rejects, 0);
  const totalData = venues.reduce((sum, venue) => sum + venue.dataTransferred, 0);
  const totalDevices = venues.reduce((sum, venue) => sum + venue.deviceCount, 0);
  const totalActiveDevices = venues.reduce((sum, venue) => sum + venue.activeDevices, 0);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Venue Count</h3>
            <MapPin className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold">{venues.length}</p>
          <p className="text-sm text-gray-400 mt-1">
            Active: {venues.filter(v => v.status === 'active').length}
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Devices per Venue</h3>
            <Signal className="h-5 w-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold">{(totalDevices / venues.length).toFixed(1)}</p>
          <p className="text-sm text-gray-400 mt-1">
            Active: {(totalActiveDevices / venues.length).toFixed(1)}
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Sessions per Venue</h3>
            <Activity className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold">{(totalSessions / venues.length).toFixed(0)}</p>
          <p className="text-sm text-gray-400 mt-1">
            Total: {totalSessions}
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Users per Venue</h3>
            <Users className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold">{(totalUsers / venues.length).toFixed(0)}</p>
          <p className="text-sm text-gray-400 mt-1">
            Total: {totalUsers}
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Rejects per Venue</h3>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-2xl font-bold">{(totalRejects / venues.length).toFixed(1)}</p>
          <p className="text-sm text-gray-400 mt-1">
            Total: {totalRejects}
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">GBs per Venue</h3>
            <BarChart2 className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold">{(totalData / venues.length).toFixed(2)}</p>
          <p className="text-sm text-gray-400 mt-1">
            Total: {totalData.toFixed(2)} GB
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[#1a1a1a] p-4 rounded-lg space-y-4">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-[200px]">
            <input
              type="text"
              placeholder="Search venues..."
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

      {/* Venues Table */}
      <div className="bg-[#1a1a1a] rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#2a2a2a]">
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Venue</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Devices</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Sessions</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Users</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Rejects</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Data (GB)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-400">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2a2a2a]">
              {venues.map((venue) => (
                <tr key={venue.id} className="hover:bg-[#2a2a2a]">
                  <td className="px-6 py-4">{venue.name}</td>
                  <td className="px-6 py-4">{venue.location}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      venue.status === 'active' 
                        ? 'bg-green-500/10 text-green-500'
                        : 'bg-gray-500/10 text-gray-500'
                    }`}>
                      {venue.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {venue.activeDevices}/{venue.deviceCount}
                  </td>
                  <td className="px-6 py-4">{venue.sessions}</td>
                  <td className="px-6 py-4">{venue.users}</td>
                  <td className="px-6 py-4">{venue.rejects}</td>
                  <td className="px-6 py-4">{venue.dataTransferred.toFixed(2)}</td>
                  <td className="px-6 py-4 text-gray-400">
                    {new Date(venue.lastActive).toLocaleString()}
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

export default VenuesView;