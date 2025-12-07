import React, { useState, useEffect } from 'react';
import { Key, RefreshCw, Play, Square, AlertTriangle } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { supabase } from '../../lib/supabase';
import { api } from '../../lib/api';

interface ApiSettingsProps {
  userId: string;
}

function ApiSettings({ userId }: ApiSettingsProps) {
  const [apiKey, setApiKey] = useState('');
  const [isAutoSyncEnabled, setIsAutoSyncEnabled] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'error'>('idle');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadApiSettings();
  }, []);

  const loadApiSettings = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('mpc_api_key, last_sync_time, auto_sync_enabled')
        .eq('id', userId)
        .single();

      if (error) throw error;

      if (data) {
        setApiKey(data.mpc_api_key || '');
        setLastSyncTime(data.last_sync_time);
        setIsAutoSyncEnabled(data.auto_sync_enabled || false);

        // Start auto-sync if enabled
        if (data.auto_sync_enabled && data.mpc_api_key) {
          api.vault.startAutoSync(userId, data.mpc_api_key);
        }
      }
    } catch (error) {
      console.error('Error loading API settings:', error);
      toast.error('Failed to load API settings');
    }
  };

  const handleSaveApiKey = async () => {
    if (!apiKey) {
      toast.error('Please enter an API key');
      return;
    }

    setIsSaving(true);

    try {
      // Validate API key by attempting to fetch data
      await api.vault.sync(userId, apiKey);

      // Save API key if validation successful
      const { error } = await supabase
        .from('profiles')
        .update({
          mpc_api_key: apiKey,
          last_sync_time: new Date().toISOString()
        })
        .eq('id', userId);

      if (error) throw error;

      toast.success('API key saved and validated successfully');
    } catch (error) {
      console.error('Error saving API key:', error);
      toast.error('Invalid API key or connection failed');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleAutoSync = async () => {
    if (!apiKey) {
      toast.error('Please save a valid API key first');
      return;
    }

    setIsSaving(true);

    try {
      const newAutoSyncState = !isAutoSyncEnabled;

      const { error } = await supabase
        .from('profiles')
        .update({
          auto_sync_enabled: newAutoSyncState
        })
        .eq('id', userId);

      if (error) throw error;

      setIsAutoSyncEnabled(newAutoSyncState);

      if (newAutoSyncState) {
        api.vault.startAutoSync(userId, apiKey);
        toast.success('Auto-sync enabled');
      } else {
        toast.success('Auto-sync disabled');
      }
    } catch (error) {
      console.error('Error toggling auto-sync:', error);
      toast.error('Failed to update auto-sync settings');
    } finally {
      setIsSaving(false);
    }
  };

  const handleManualSync = async () => {
    if (!apiKey) {
      toast.error('Please save a valid API key first');
      return;
    }

    setSyncStatus('syncing');

    try {
      await api.vault.sync(userId, apiKey);
      
      // Update last sync time
      await supabase
        .from('profiles')
        .update({
          last_sync_time: new Date().toISOString()
        })
        .eq('id', userId);

      setLastSyncTime(new Date().toISOString());
      setSyncStatus('idle');
      toast.success('Data synced successfully');
    } catch (error) {
      console.error('Error syncing data:', error);
      setSyncStatus('error');
      toast.error('Failed to sync data');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">MPC Vault API Configuration</h3>
        
        <div className="space-y-4">
          <div>
            <label htmlFor="apiKey" className="block text-sm text-gray-400 mb-2">
              API Key
            </label>
            <div className="relative">
              <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                id="apiKey"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Enter your MPC Vault API key"
              />
            </div>
          </div>

          <button
            onClick={handleSaveApiKey}
            disabled={isSaving}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg ${
              isSaving ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSaving ? 'Saving...' : 'Save API Key'}
          </button>
        </div>
      </div>

      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Sync Settings</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Auto-Sync</h4>
              <p className="text-sm text-gray-400">
                Automatically sync data every 5 minutes
              </p>
            </div>
            <button
              onClick={handleToggleAutoSync}
              disabled={isSaving || !apiKey}
              className={`p-2 rounded-lg ${
                isAutoSyncEnabled 
                  ? 'bg-green-500/10 text-green-500' 
                  : 'bg-[#2a2a2a] text-gray-400'
              }`}
            >
              {isAutoSyncEnabled ? <Square className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium">Manual Sync</h4>
              <p className="text-sm text-gray-400">
                Last synced: {lastSyncTime ? new Date(lastSyncTime).toLocaleString() : 'Never'}
              </p>
            </div>
            <button
              onClick={handleManualSync}
              disabled={syncStatus === 'syncing' || !apiKey}
              className={`p-2 rounded-lg bg-[#2a2a2a] text-gray-400 hover:bg-[#3a3a3a] ${
                syncStatus === 'syncing' ? 'animate-spin' : ''
              }`}
            >
              {syncStatus === 'syncing' ? (
                <RefreshCw className="h-5 w-5" />
              ) : syncStatus === 'error' ? (
                <AlertTriangle className="h-5 w-5 text-red-500" />
              ) : (
                <RefreshCw className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApiSettings;