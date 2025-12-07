import React, { useState } from 'react';
import { KeyRound, Shield, Smartphone, Mail } from 'lucide-react';
import { toast } from 'react-hot-toast';

function SecuritySettings() {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [isSaving2FA, setIsSaving2FA] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [preferredMethod, setPreferredMethod] = useState<'sms' | 'email'>('sms');

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsChangingPassword(true);

    try {
      // Simulated API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Password updated successfully');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      console.error('Error changing password:', error);
      toast.error('Failed to update password');
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handle2FAToggle = async () => {
    setIsSaving2FA(true);

    try {
      // Simulated API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTwoFactorEnabled(!twoFactorEnabled);
      toast.success(`2FA ${twoFactorEnabled ? 'disabled' : 'enabled'} successfully`);
    } catch (error) {
      console.error('Error toggling 2FA:', error);
      toast.error('Failed to update 2FA settings');
    } finally {
      setIsSaving2FA(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Password Change Section */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <h3 className="text-lg font-semibold mb-4">Change Password</h3>
        <form onSubmit={handlePasswordChange} className="space-y-4">
          <div>
            <label htmlFor="currentPassword" className="block text-sm text-gray-400 mb-1">
              Current Password
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                id="currentPassword"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="newPassword" className="block text-sm text-gray-400 mb-1">
              New Password
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                id="newPassword"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm text-gray-400 mb-1">
              Confirm New Password
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                id="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isChangingPassword}
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg ${
              isChangingPassword ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isChangingPassword ? 'Updating Password...' : 'Update Password'}
          </button>
        </form>
      </div>

      {/* Two-Factor Authentication Section */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold">Two-Factor Authentication</h3>
            <p className="text-sm text-gray-400 mt-1">
              Add an extra layer of security to your account
            </p>
          </div>
          <button
            onClick={handle2FAToggle}
            disabled={isSaving2FA}
            className={`px-4 py-2 rounded-lg ${
              twoFactorEnabled
                ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20'
                : 'bg-green-500/10 text-green-500 hover:bg-green-500/20'
            }`}
          >
            {isSaving2FA ? 'Saving...' : twoFactorEnabled ? 'Disable 2FA' : 'Enable 2FA'}
          </button>
        </div>

        {twoFactorEnabled && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Preferred Authentication Method
              </label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="sms"
                    checked={preferredMethod === 'sms'}
                    onChange={(e) => setPreferredMethod(e.target.value as 'sms')}
                    className="mr-2"
                  />
                  <Smartphone className="h-4 w-4 mr-1" />
                  SMS
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="email"
                    checked={preferredMethod === 'email'}
                    onChange={(e) => setPreferredMethod(e.target.value as 'email')}
                    className="mr-2"
                  />
                  <Mail className="h-4 w-4 mr-1" />
                  Email
                </label>
              </div>
            </div>

            <div className="bg-[#2a2a2a] p-4 rounded-lg">
              <div className="flex items-start space-x-3">
                <Shield className="h-5 w-5 text-green-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Two-Factor Authentication is Active</p>
                  <p className="text-sm text-gray-400 mt-1">
                    You'll be asked to enter a verification code when signing in from a new device
                    or browser.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default SecuritySettings;