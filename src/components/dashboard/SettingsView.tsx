import React, { useState } from 'react';
import { 
  User, Mail, Phone, MapPin, Shield, Building2,
  CreditCard, Eye, EyeOff, Briefcase, Wallet
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import BankAccountSetup from './BankAccountSetup';
import SecuritySettings from './SecuritySettings';
import NotificationSettings from './NotificationSettings';
import SupportSettings from './SupportSettings';

interface SettingsViewProps {
  userData: {
    id: string;
    email: string;
    profile: {
      username: string;
      phone_number?: string;
      business_type?: string;
      company_name?: string;
      notifications_enabled?: boolean;
      role?: string;
    };
  };
}

function SettingsView({ userData }: SettingsViewProps) {
  const [activeSection, setActiveSection] = useState('profile');
  const [isUpdating, setIsUpdating] = useState(false);
  const [showTaxId, setShowTaxId] = useState(false);
  const [formData, setFormData] = useState({
    // Basic Information
    username: userData.profile?.username || '',
    email: userData.email || '',
    phone_number: userData.profile?.phone_number || '',

    // Business Information
    business_type: userData.profile?.business_type || 'individual',
    company_name: userData.profile?.company_name || '',
    tax_id: '',
    tax_id_last_four: '',

    // Address Information
    address_line1: '',
    address_line2: '',
    city: '',
    state: '',
    postal_code: '',
    country: ''
  });

  const isAdmin = userData.profile?.role === 'admin' || userData.profile?.role === 'super_admin';

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsUpdating(true);

    try {
      // Simulated API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile');
    } finally {
      setIsUpdating(false);
    }
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'security':
        return <SecuritySettings />;
      case 'notifications':
        return <NotificationSettings />;
      case 'support':
        return <SupportSettings />;
      default:
        return (
          <div className="space-y-6">
            <form onSubmit={handleProfileUpdate} className="bg-[#1a1a1a] p-6 rounded-lg space-y-6">
              {/* Basic Information */}
              <div id="basic_info" className="space-y-4">
                <h3 className="text-lg font-semibold">Basic Information</h3>
                
                <div>
                  <label htmlFor="username" className="block text-sm text-gray-400 mb-1">
                    Username
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      id="username"
                      value={formData.username}
                      onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm text-gray-400 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm text-gray-400 mb-1">
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      id="phone"
                      value={formData.phone_number}
                      onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                      className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Business Information */}
              {isAdmin ? (
                <div id="tax_info" className="space-y-4">
                  <h3 className="text-lg font-semibold">Business Information</h3>
                  
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">
                      Account Type
                    </label>
                    <div className="flex space-x-4">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="individual"
                          checked={formData.business_type === 'individual'}
                          onChange={(e) => setFormData({ ...formData, business_type: e.target.value })}
                          className="mr-2"
                        />
                        Individual
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          value="business"
                          checked={formData.business_type === 'business'}
                          onChange={(e) => setFormData({ ...formData, business_type: e.target.value })}
                          className="mr-2"
                        />
                        Business
                      </label>
                    </div>
                  </div>

                  {formData.business_type === 'business' && (
                    <div>
                      <label htmlFor="company_name" className="block text-sm text-gray-400 mb-1">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          id="company_name"
                          value={formData.company_name}
                          onChange={(e) => setFormData({ ...formData, company_name: e.target.value })}
                          className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>
                  )}

                  <div>
                    <label htmlFor="tax_id" className="block text-sm text-gray-400 mb-1">
                      {formData.business_type === 'business' ? 'EIN' : 'SSN'}
                    </label>
                    <div className="relative">
                      <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type={showTaxId ? 'text' : 'password'}
                        id="tax_id"
                        value={formData.tax_id}
                        onChange={(e) => setFormData({ ...formData, tax_id: e.target.value })}
                        className="w-full pl-10 pr-12 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowTaxId(!showTaxId)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2"
                      >
                        {showTaxId ? (
                          <EyeOff className="h-5 w-5 text-gray-400" />
                        ) : (
                          <Eye className="h-5 w-5 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div id="tax_info" className="space-y-4">
                  <h3 className="text-lg font-semibold">Business Information</h3>
                  <div className="bg-[#2a2a2a] p-4 rounded-lg">
                    <p className="text-gray-400">
                      Business information can only be modified by company administrators.
                      Please contact your administrator for any changes.
                    </p>
                  </div>
                </div>
              )}

              {/* Banking Information */}
              <div id="bank_info" className="space-y-4">
                <h3 className="text-lg font-semibold">Banking Information</h3>
                <BankAccountSetup userId={userData.id} />
              </div>

              {/* Address Information */}
              {isAdmin ? (
                <div id="address" className="space-y-4">
                  <h3 className="text-lg font-semibold">Address Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="address_line1" className="block text-sm text-gray-400 mb-1">
                        Address Line 1
                      </label>
                      <input
                        type="text"
                        id="address_line1"
                        value={formData.address_line1}
                        onChange={(e) => setFormData({ ...formData, address_line1: e.target.value })}
                        className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="address_line2" className="block text-sm text-gray-400 mb-1">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        id="address_line2"
                        value={formData.address_line2}
                        onChange={(e) => setFormData({ ...formData, address_line2: e.target.value })}
                        className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-sm text-gray-400 mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="state" className="block text-sm text-gray-400 mb-1">
                        State/Province
                      </label>
                      <input
                        type="text"
                        id="state"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="postal_code" className="block text-sm text-gray-400 mb-1">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        id="postal_code"
                        value={formData.postal_code}
                        onChange={(e) => setFormData({ ...formData, postal_code: e.target.value })}
                        className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="country" className="block text-sm text-gray-400 mb-1">
                        Country
                      </label>
                      <input
                        type="text"
                        id="country"
                        value={formData.country}
                        onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                        className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <div id="address" className="space-y-4">
                  <h3 className="text-lg font-semibold">Address Information</h3>
                  <div className="bg-[#2a2a2a] p-4 rounded-lg">
                    <p className="text-gray-400">
                      Address information can only be modified by company administrators.
                      Please contact your administrator for any changes.
                    </p>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isUpdating}
                className={`w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg ${
                  isUpdating ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isUpdating ? 'Updating Profile...' : 'Update Profile'}
              </button>
            </form>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Navigation Tabs */}
      <div className="flex space-x-4 mb-8 overflow-x-auto">
        <button
          onClick={() => setActiveSection('profile')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeSection === 'profile'
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:bg-[#2a2a2a]'
          }`}
        >
          Profile Settings
        </button>
        <button
          onClick={() => setActiveSection('security')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeSection === 'security'
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:bg-[#2a2a2a]'
          }`}
        >
          Security
        </button>
        <button
          onClick={() => setActiveSection('notifications')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeSection === 'notifications'
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:bg-[#2a2a2a]'
          }`}
        >
          Notifications
        </button>
        <button
          onClick={() => setActiveSection('support')}
          className={`px-4 py-2 rounded-lg whitespace-nowrap ${
            activeSection === 'support'
              ? 'bg-blue-600 text-white'
              : 'text-gray-400 hover:bg-[#2a2a2a]'
          }`}
        >
          Support
        </button>
      </div>

      {/* Content */}
      {renderContent()}
    </div>
  );
}

export default SettingsView;