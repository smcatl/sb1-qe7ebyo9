import React, { useState } from 'react';
import { Bell, Mail, Smartphone, Wallet, Shield, Activity } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  email: boolean;
  sms: boolean;
  push: boolean;
  icon: React.ReactNode;
}

function NotificationSettings() {
  const [isSaving, setIsSaving] = useState(false);
  const [settings, setSettings] = useState<NotificationSetting[]>([
    {
      id: 'security',
      title: 'Security Alerts',
      description: 'Get notified about security-related events',
      email: true,
      sms: true,
      push: true,
      icon: <Shield className="h-5 w-5 text-blue-500" />
    },
    {
      id: 'earnings',
      title: 'Earnings Updates',
      description: 'Notifications about your earnings and rewards',
      email: true,
      sms: false,
      push: true,
      icon: <Wallet className="h-5 w-5 text-green-500" />
    },
    {
      id: 'devices',
      title: 'Device Status',
      description: 'Updates about your device health and connectivity',
      email: true,
      sms: true,
      push: true,
      icon: <Activity className="h-5 w-5 text-purple-500" />
    }
  ]);

  const handleToggle = (settingId: string, channel: 'email' | 'sms' | 'push') => {
    setSettings(settings.map(setting => {
      if (setting.id === settingId) {
        return {
          ...setting,
          [channel]: !setting[channel]
        };
      }
      return setting;
    }));
  };

  const handleSave = async () => {
    setIsSaving(true);

    try {
      // Simulated API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Notification settings updated successfully');
    } catch (error) {
      console.error('Error saving notification settings:', error);
      toast.error('Failed to update notification settings');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Notification Preferences</h3>
            <p className="text-sm text-gray-400 mt-1">
              Choose how you want to receive notifications
            </p>
          </div>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className={`bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg ${
              isSaving ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>

        <div className="space-y-6">
          {settings.map((setting) => (
            <div key={setting.id} className="bg-[#2a2a2a] p-4 rounded-lg">
              <div className="flex items-start space-x-3 mb-4">
                {setting.icon}
                <div>
                  <h4 className="font-medium">{setting.title}</h4>
                  <p className="text-sm text-gray-400">{setting.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <button
                  onClick={() => handleToggle(setting.id, 'email')}
                  className={`flex items-center justify-center space-x-2 p-2 rounded-lg ${
                    setting.email
                      ? 'bg-blue-500/10 text-blue-500'
                      : 'bg-[#3a3a3a] text-gray-400'
                  }`}
                >
                  <Mail className="h-4 w-4" />
                  <span>Email</span>
                </button>

                <button
                  onClick={() => handleToggle(setting.id, 'sms')}
                  className={`flex items-center justify-center space-x-2 p-2 rounded-lg ${
                    setting.sms
                      ? 'bg-blue-500/10 text-blue-500'
                      : 'bg-[#3a3a3a] text-gray-400'
                  }`}
                >
                  <Smartphone className="h-4 w-4" />
                  <span>SMS</span>
                </button>

                <button
                  onClick={() => handleToggle(setting.id, 'push')}
                  className={`flex items-center justify-center space-x-2 p-2 rounded-lg ${
                    setting.push
                      ? 'bg-blue-500/10 text-blue-500'
                      : 'bg-[#3a3a3a] text-gray-400'
                  }`}
                >
                  <Bell className="h-4 w-4" />
                  <span>Push</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default NotificationSettings;