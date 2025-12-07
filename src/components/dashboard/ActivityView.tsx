import React, { useState } from 'react';
import { Activity, Users, AlertTriangle, BarChart2, CheckCircle } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import DateRangeFilter from './DateRangeFilter';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ActivityStats {
  totalSessions: number;
  totalUsers: number;
  totalAccepted: number;
  totalRejects: number;
  totalGBs: number;
  history: {
    date: string;
    sessions: number;
    users: number;
    accepted: number;
    rejects: number;
    gbs: number;
  }[];
}

function ActivityView() {
  const [timeframes, setTimeframes] = useState({
    sessions: '30d',
    users: '30d',
    rejects: '30d',
    gbs: '30d'
  });

  // Mock data - replace with actual data from your API
  const activityData: ActivityStats = {
    totalSessions: 24891,
    totalUsers: 18234,
    totalAccepted: 17802,
    totalRejects: 432,
    totalGBs: 892.45,
    history: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      sessions: Math.floor(Math.random() * 1000),
      users: Math.floor(Math.random() * 800),
      accepted: Math.floor(Math.random() * 750),
      rejects: Math.floor(Math.random() * 20),
      gbs: Math.random() * 50
    }))
  };

  // Chart configuration
  const createChartData = (metric: 'sessions' | 'users' | 'accepted' | 'rejects' | 'gbs') => ({
    labels: activityData.history.map(item => item.date),
    datasets: [
      {
        label: metric.charAt(0).toUpperCase() + metric.slice(1),
        data: activityData.history.map(item => item[metric]),
        borderColor: metric === 'sessions' ? 'rgb(59, 130, 246)' :
                    metric === 'users' ? 'rgb(34, 197, 94)' :
                    metric === 'accepted' ? 'rgb(16, 185, 129)' :
                    metric === 'rejects' ? 'rgb(239, 68, 68)' :
                    'rgb(234, 179, 8)',
        backgroundColor: metric === 'sessions' ? 'rgba(59, 130, 246, 0.5)' :
                        metric === 'users' ? 'rgba(34, 197, 94, 0.5)' :
                        metric === 'accepted' ? 'rgba(16, 185, 129, 0.5)' :
                        metric === 'rejects' ? 'rgba(239, 68, 68, 0.5)' :
                        'rgba(234, 179, 8, 0.5)',
        tension: 0.4
      }
    ]
  });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Total Sessions</h3>
            <Activity className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold">{activityData.totalSessions}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg {(activityData.totalSessions / 30).toFixed(0)}/day
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Total Users</h3>
            <Users className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold">{activityData.totalUsers}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg {(activityData.totalUsers / 30).toFixed(0)}/day
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Total Accepted</h3>
            <CheckCircle className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="text-2xl font-bold">{activityData.totalAccepted}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg {(activityData.totalAccepted / 30).toFixed(1)}/day
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Total Rejects</h3>
            <AlertTriangle className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-2xl font-bold">{activityData.totalRejects}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg {(activityData.totalRejects / 30).toFixed(1)}/day
          </p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Total GBs Offloaded</h3>
            <BarChart2 className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold">{activityData.totalGBs.toFixed(2)}</p>
          <p className="text-sm text-gray-400 mt-1">
            Avg {(activityData.totalGBs / 30).toFixed(2)} GB/day
          </p>
        </div>
      </div>

      {/* Sessions Chart */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Sessions Over Time</h3>
          <select
            value={timeframes.sessions}
            onChange={(e) => setTimeframes({ ...timeframes, sessions: e.target.value })}
            className="px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
        <div className="h-[300px]">
          <Line data={createChartData('sessions')} options={chartOptions} />
        </div>
      </div>

      {/* Users Chart */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Users Over Time</h3>
          <select
            value={timeframes.users}
            onChange={(e) => setTimeframes({ ...timeframes, users: e.target.value })}
            className="px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
        <div className="h-[300px]">
          <Line data={createChartData('users')} options={chartOptions} />
        </div>
      </div>

      {/* Accepted/Rejects Chart */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Accepted vs Rejects Over Time</h3>
          <select
            value={timeframes.rejects}
            onChange={(e) => setTimeframes({ ...timeframes, rejects: e.target.value })}
            className="px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
        <div className="h-[300px]">
          <Line 
            data={{
              labels: activityData.history.map(item => item.date),
              datasets: [
                {
                  label: 'Accepted',
                  data: activityData.history.map(item => item.accepted),
                  borderColor: 'rgb(16, 185, 129)',
                  backgroundColor: 'rgba(16, 185, 129, 0.5)',
                  tension: 0.4
                },
                {
                  label: 'Rejects',
                  data: activityData.history.map(item => item.rejects),
                  borderColor: 'rgb(239, 68, 68)',
                  backgroundColor: 'rgba(239, 68, 68, 0.5)',
                  tension: 0.4
                }
              ]
            }}
            options={{
              ...chartOptions,
              plugins: {
                ...chartOptions.plugins,
                legend: {
                  display: true,
                  position: 'top' as const
                }
              }
            }}
          />
        </div>
      </div>

      {/* GBs Chart */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Data Transfer Over Time</h3>
          <select
            value={timeframes.gbs}
            onChange={(e) => setTimeframes({ ...timeframes, gbs: e.target.value })}
            className="px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
        </div>
        <div className="h-[300px]">
          <Line data={createChartData('gbs')} options={chartOptions} />
        </div>
      </div>
    </div>
  );
}

export default ActivityView;