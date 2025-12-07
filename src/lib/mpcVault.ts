import { supabase } from './supabase';
import { toast } from 'react-hot-toast';

interface VaultData {
  device_id: string;
  earnings: {
    amount: number;
    timestamp: string;
    type: string;
    token_type: 'HNT' | 'MOBILE' | 'IOT';
    transaction_hash: string;
  }[];
  status: {
    online: boolean;
    last_seen: string;
    health: number;
    firmware_version: string;
    temperature: number;
  };
  network: {
    connections: number;
    bandwidth_used: number;
    latency: number;
    signal_strength: number;
    connected_devices: number;
  };
  location: {
    lat: number;
    lng: number;
    elevation: number;
    accuracy: number;
  };
}

export const mpcVaultApi = {
  // Fetch data from MPC Vault API
  fetchVaultData: async (apiKey: string): Promise<VaultData[]> => {
    try {
      const response = await fetch('https://api.mpcvault.com/v1/devices', {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch data from MPC Vault');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching from MPC Vault:', error);
      throw error;
    }
  },

  // Fetch specific device details
  fetchDeviceDetails: async (apiKey: string, deviceId: string): Promise<VaultData> => {
    try {
      const response = await fetch(`https://api.mpcvault.com/v1/devices/${deviceId}`, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to fetch device details');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching device details:', error);
      throw error;
    }
  },

  // Sync data from MPC Vault to Supabase
  syncToSupabase: async (apiKey: string, userId: string) => {
    try {
      // Fetch data from MPC Vault
      const vaultData = await mpcVaultApi.fetchVaultData(apiKey);

      // Begin transaction
      const updates = vaultData.map(async (device) => {
        // Update device status
        const { error: deviceError } = await supabase
          .from('devices')
          .upsert({
            user_id: userId,
            device_id: device.device_id,
            status: device.status.online ? 'active' : 'inactive',
            last_active: device.status.last_seen,
            location: `${device.location.lat},${device.location.lng}`,
            metadata: {
              health: device.status.health,
              network: device.network,
              firmware: device.status.firmware_version,
              temperature: device.status.temperature,
              elevation: device.location.elevation,
              accuracy: device.location.accuracy
            }
          }, {
            onConflict: 'device_id'
          });

        if (deviceError) throw deviceError;

        // Process earnings with transaction hashes
        const earnings = device.earnings.map(earning => ({
          user_id: userId,
          device_id: device.device_id,
          amount: earning.amount,
          type: earning.type,
          earned_at: earning.timestamp,
          currency: earning.token_type,
          transaction_hash: earning.transaction_hash,
          metadata: {
            network_stats: {
              connections: device.network.connections,
              bandwidth_used: device.network.bandwidth_used,
              signal_strength: device.network.signal_strength
            }
          }
        }));

        if (earnings.length > 0) {
          const { error: earningsError } = await supabase
            .from('earnings')
            .upsert(earnings, {
              onConflict: 'transaction_hash'
            });

          if (earningsError) throw earningsError;
        }

        // Calculate and update total earnings
        const totalEarnings = earnings.reduce((acc, curr) => acc + curr.amount, 0);
        
        // Log activity with detailed metadata
        await supabase
          .from('activity_logs')
          .insert({
            user_id: userId,
            action: 'sync_vault_data',
            entity_type: 'device',
            entity_id: device.device_id,
            metadata: {
              sync_time: new Date().toISOString(),
              earnings_count: earnings.length,
              total_earnings: totalEarnings,
              device_health: device.status.health,
              connected_devices: device.network.connected_devices,
              bandwidth_usage: device.network.bandwidth_used
            }
          });
      });

      await Promise.all(updates);
      toast.success('Successfully synced data from MPC Vault');
    } catch (error) {
      console.error('Error syncing data:', error);
      toast.error('Failed to sync data from MPC Vault');
      throw error;
    }
  },

  // Start automatic sync with health check
  startAutoSync: (apiKey: string, userId: string, interval = 300000) => {
    let failedAttempts = 0;
    const maxFailedAttempts = 3;

    const syncInterval = setInterval(async () => {
      try {
        await mpcVaultApi.syncToSupabase(apiKey, userId);
        failedAttempts = 0; // Reset counter on success
      } catch (error) {
        failedAttempts++;
        console.error(`Auto-sync failed (attempt ${failedAttempts}):`, error);
        
        if (failedAttempts >= maxFailedAttempts) {
          clearInterval(syncInterval);
          toast.error('Auto-sync disabled due to repeated failures. Please check your connection.');
        }
      }
    }, interval);

    return () => clearInterval(syncInterval);
  }
};