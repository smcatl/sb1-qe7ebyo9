// Development data for testing UI
export const DEV_DATA = {
  stats: {
    totalVenues: 78,
    activeVenues: 72,
    totalDevices: 156,
    activeDevices: 142,
    devicesWithIssues: 14,
    totalSessions: 24891,
    totalUsers: 18234,
    totalAccepted: 17802,
    totalRejects: 432,
    totalDataTransferred: 892.45
  },
  devices: [
    {
      id: 'dev-1',
      device_id: 'MCD-10790',
      location: 'Atlanta, GA',
      status: 'active',
      start_date: '2024-01-15',
      last_active: '2024-02-12T15:30:00Z',
      device_type: 'outdoor'
    },
    {
      id: 'dev-2',
      device_id: 'MCD-10791',
      location: 'Miami, FL',
      status: 'inactive',
      start_date: '2024-01-20',
      last_active: '2024-02-11T18:45:00Z',
      device_type: 'indoor'
    }
  ],
  totalEarnings: 2456.78,
  monthlyEarnings: [
    { date: '2024-01', earnings: 1234.56 },
    { date: '2024-02', earnings: 1567.89 }
  ],
  transactions: [
    {
      id: 'tx-1',
      type: 'reward',
      amount: 125.45,
      currency: 'USD',
      status: 'completed',
      created_at: '2024-02-12T10:30:00Z'
    },
    {
      id: 'tx-2',
      type: 'payout',
      amount: 1000.00,
      currency: 'USD',
      status: 'completed',
      created_at: '2024-02-11T15:45:00Z'
    }
  ],
  activityLogs: [
    {
      id: 'log-1',
      action: 'Device MCD-10790 went offline',
      entity_type: 'device',
      created_at: '2024-02-12T14:30:00Z'
    },
    {
      id: 'log-2',
      action: 'Earned 50 USD from device MCD-10791',
      entity_type: 'earnings',
      created_at: '2024-02-12T12:15:00Z'
    }
  ]
};