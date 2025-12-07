import React, { useState } from 'react';
import { Wallet, Building2, Wifi, CreditCard, Download } from 'lucide-react';
import DateRangeFilter from './DateRangeFilter';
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

interface EarningStats {
  totalEarnings: number;
  earningsByVenue: { [key: string]: number };
  earningsByDevice: { [key: string]: number };
  totalPaidOut: number;
  availableForPayout: number;
  earningsHistory: {
    date: string;
    amount: number;
  }[];
}

function EarningsView() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [timeframe, setTimeframe] = useState('30d');

  // Mock data - replace with actual data from your API
  const earningsData: EarningStats = {
    totalEarnings: 25678.45,
    earningsByVenue: {
      'Downtown Hub': 8234.56,
      'Airport Terminal': 6789.23,
      'Shopping Mall': 5432.12
    },
    earningsByDevice: {
      'MCD-10790': 3456.78,
      'MCD-10791': 2987.65,
      'MCD-10792': 2345.67
    },
    totalPaidOut: 15000.00,
    availableForPayout: 10678.45,
    earningsHistory: Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      amount: Math.random() * 1000
    }))
  };

  // Chart data
  const chartData = {
    labels: earningsData.earningsHistory.map(item => item.date),
    datasets: [
      {
        label: 'Daily Earnings',
        data: earningsData.earningsHistory.map(item => item.amount),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.4
      }
    ]
  };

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
            <h3 className="text-sm text-gray-400">Total Earnings</h3>
            <Wallet className="h-5 w-5 text-green-500" />
          </div>
          <p className="text-2xl font-bold">${earningsData.totalEarnings.toFixed(2)}</p>
          <p className="text-sm text-gray-400 mt-1">All time earnings</p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Earnings by Venue</h3>
            <Building2 className="h-5 w-5 text-blue-500" />
          </div>
          <p className="text-2xl font-bold">
            ${(earningsData.totalEarnings / Object.keys(earningsData.earningsByVenue).length).toFixed(2)}
          </p>
          <p className="text-sm text-gray-400 mt-1">Average per venue</p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Earnings by Device</h3>
            <Wifi className="h-5 w-5 text-purple-500" />
          </div>
          <p className="text-2xl font-bold">
            ${(earningsData.totalEarnings / Object.keys(earningsData.earningsByDevice).length).toFixed(2)}
          </p>
          <p className="text-sm text-gray-400 mt-1">Average per device</p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Total Paid Out</h3>
            <CreditCard className="h-5 w-5 text-yellow-500" />
          </div>
          <p className="text-2xl font-bold">${earningsData.totalPaidOut.toFixed(2)}</p>
          <p className="text-sm text-gray-400 mt-1">Processed payments</p>
        </div>

        <div className="bg-[#1a1a1a] p-6 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm text-gray-400">Available for Payout</h3>
            <Download className="h-5 w-5 text-red-500" />
          </div>
          <p className="text-2xl font-bold">${earningsData.availableForPayout.toFixed(2)}</p>
          <p className="text-sm text-gray-400 mt-1">Ready to withdraw</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-[#1a1a1a] p-4 rounded-lg space-y-4">
        <div className="flex flex-wrap gap-4">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
            <option value="all">All Time</option>
          </select>
        </div>
        <DateRangeFilter
          startDate={startDate}
          endDate={endDate}
          onStartDateChange={setStartDate}
          onEndDateChange={setEndDate}
        />
      </div>

      {/* Earnings Chart */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Earnings Over Time</h3>
        <div className="h-[400px]">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      {/* Recent Earnings */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Recent Earnings</h3>
        <div className="space-y-4">
          {earningsData.earningsHistory.slice(0, 5).map((earning, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-[#2a2a2a] rounded-lg">
              <div>
                <p className="font-medium">${earning.amount.toFixed(2)}</p>
                <p className="text-sm text-gray-400">{earning.date}</p>
              </div>
              <span className="text-green-500">+${earning.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default EarningsView;