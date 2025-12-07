import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Signal, Wifi, BarChart2, Settings, Menu, X, LogIn, UserPlus,
  Download, Bell, ChevronDown, Calendar, Activity, Wallet, FileText, Upload,
  LogOut, MapPin
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import { supabase } from '../lib/supabase';
import { exportHelpers } from '../lib/export';
import { DEV_DATA } from '../lib/devData';

import DevicesView from './dashboard/DevicesView';
import EarningsView from './dashboard/EarningsView';
import TransactionsView from './dashboard/TransactionsView';
import ActivityView from './dashboard/ActivityView';
import SettingsView from './dashboard/SettingsView';
import ProfileCompletionChecklist from './dashboard/ProfileCompletionChecklist';

const DEV_USER = {
  id: '123e4567-e89b-12d3-a456-426614174000',
  email: 'dev@example.com',
  profile: {
    username: 'DevUser',
    phone_number: '+1234567890',
    business_type: 'company',
    company_name: 'Dev Company',
    notifications_enabled: true
  }
};

interface Notification {
  id: number;
  type: 'profile' | 'device' | 'earnings';
  message: string;
  time: string;
  unread: boolean;
}

function Dashboard() {
  const closeTimeoutRef = useRef<{[key: string]: NodeJS.Timeout}>({});

  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showExportMenu, setShowExportMenu] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'profile',
      message: 'Please complete your profile setup',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      type: 'device',
      message: 'Device MCD-10790 is offline',
      time: '3 hours ago',
      unread: true
    },
    {
      id: 3,
      type: 'earnings',
      message: 'New earnings: +$50',
      time: '5 hours ago',
      unread: false
    }
  ]);

  const location = useLocation();
  const navigate = useNavigate();
  
  const exportMenuRef = useRef<HTMLDivElement>(null);
  const notificationsRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => n.unread).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
        setShowExportMenu(false);
      }
      if (notificationsRef.current && !notificationsRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowMobileMenu(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDropdownHover = (
    element: HTMLElement | null,
    button: HTMLElement | null,
    isOpen: boolean,
    setIsOpen: (open: boolean) => void,
    dropdownId: string
  ) => {
    if (!element || !button) return;

    const handleMouseEnter = () => {
      if (closeTimeoutRef.current[dropdownId]) {
        clearTimeout(closeTimeoutRef.current[dropdownId]);
        delete closeTimeoutRef.current[dropdownId];
      }
      setIsOpen(true);
    };

    const handleMouseLeave = (e: MouseEvent) => {
      const rect = element.getBoundingClientRect();
      const buttonRect = button.getBoundingClientRect();
      
      const isOutsideDropdown = e.clientX < rect.left || 
                               e.clientX > rect.right || 
                               e.clientY < rect.top || 
                               e.clientY > rect.bottom;
      
      const isOutsideButton = e.clientX < buttonRect.left || 
                             e.clientX > buttonRect.right || 
                             e.clientY < buttonRect.top || 
                             e.clientY > buttonRect.bottom;

      if (isOutsideDropdown && isOutsideButton) {
        if (closeTimeoutRef.current[dropdownId]) {
          clearTimeout(closeTimeoutRef.current[dropdownId]);
        }
        
        closeTimeoutRef.current[dropdownId] = setTimeout(() => {
          setIsOpen(false);
          delete closeTimeoutRef.current[dropdownId];
        }, 1000);
      }
    };

    if (isOpen) {
      element.addEventListener('mouseleave', handleMouseLeave as any);
      button.addEventListener('mouseleave', handleMouseLeave as any);
      element.addEventListener('mouseenter', handleMouseEnter);
      button.addEventListener('mouseenter', handleMouseEnter);

      return () => {
        element.removeEventListener('mouseleave', handleMouseLeave as any);
        button.removeEventListener('mouseleave', handleMouseLeave as any);
        element.removeEventListener('mouseenter', handleMouseEnter);
        button.removeEventListener('mouseenter', handleMouseEnter);
        
        if (closeTimeoutRef.current[dropdownId]) {
          clearTimeout(closeTimeoutRef.current[dropdownId]);
          delete closeTimeoutRef.current[dropdownId];
        }
      };
    }
  };

  const exportButtonRef = useRef<HTMLButtonElement>(null);
  const notificationsButtonRef = useRef<HTMLButtonElement>(null);
  const userMenuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (showExportMenu) {
      return handleDropdownHover(
        exportMenuRef.current,
        exportButtonRef.current,
        showExportMenu,
        setShowExportMenu,
        'export'
      );
    }
  }, [showExportMenu]);

  useEffect(() => {
    if (showNotifications) {
      return handleDropdownHover(
        notificationsRef.current,
        notificationsButtonRef.current,
        showNotifications,
        setShowNotifications,
        'notifications'
      );
    }
  }, [showNotifications]);

  useEffect(() => {
    if (showMobileMenu) {
      return handleDropdownHover(
        userMenuRef.current,
        userMenuButtonRef.current,
        showMobileMenu,
        setShowMobileMenu,
        'userMenu'
      );
    }
  }, [showMobileMenu]);

  useEffect(() => {
    return () => {
      Object.values(closeTimeoutRef.current).forEach(timeout => {
        clearTimeout(timeout);
      });
    };
  }, []);

  const handleNotificationClick = (notificationId: number) => {
    setNotifications(prev => prev.map(notification => 
      notification.id === notificationId 
        ? { ...notification, unread: !notification.unread }
        : notification
    ));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(notification => ({
      ...notification,
      unread: false
    })));
  };

  const handleSignOut = () => {
    navigate('/');
    toast.success('Signed out successfully');
  };

  const handleBoxClick = (tab: string) => {
    setActiveTab(tab);
  };

  const handleExport = async (format: 'csv' | 'excel' | 'pdf') => {
    try {
      let exportData = [];
      let title = '';

      switch (activeTab) {
        case 'overview':
          // Get all stats from the current view
          const stats = [
            { metric: 'Venues', total: DEV_DATA.stats.totalVenues, active: DEV_DATA.stats.activeVenues },
            { metric: 'Devices', total: DEV_DATA.stats.totalDevices, active: DEV_DATA.stats.activeDevices },
            { metric: 'Sessions', total: DEV_DATA.stats.totalSessions },
            { metric: 'Users', total: DEV_DATA.stats.totalUsers },
            { metric: 'Rejects', total: DEV_DATA.stats.totalRejects },
            { metric: 'Data Transfer (GB)', total: DEV_DATA.stats.totalDataTransferred.toFixed(2) },
            { metric: 'Total Earnings', total: `$${DEV_DATA.totalEarnings}` }
          ];

          // Format for export
          exportData = stats.map(stat => ({
            Metric: stat.metric,
            Total: stat.total,
            Active: stat.active || '-',
            'Daily Average': stat.total ? (stat.total / 30).toFixed(2) : '-'
          }));
          title = 'Overview';
          break;

        case 'venues':
          exportData = DEV_DATA.venues.map(venue => ({
            Name: venue.name,
            Location: venue.location,
            Status: venue.status,
            Sessions: venue.sessions,
            Users: venue.users,
            Rejects: venue.rejects,
            'Data Transfer (GB)': venue.dataTransferred.toFixed(2),
            'Last Active': new Date(venue.lastActive).toLocaleString()
          }));
          title = 'Venues';
          break;

        case 'devices':
          exportData = DEV_DATA.devices.map(device => ({
            'Device ID': device.device_id,
            Location: device.location,
            Status: device.status,
            'Start Date': device.start_date,
            'Last Active': new Date(device.last_active).toLocaleString(),
            Type: device.device_type
          }));
          title = 'Devices';
          break;

        case 'earnings':
          exportData = DEV_DATA.transactions.map(tx => ({
            Type: tx.type,
            Amount: `${tx.amount} ${tx.currency}`,
            Status: tx.status,
            Date: new Date(tx.created_at).toLocaleString()
          }));
          title = 'Earnings';
          break;

        case 'activity':
          exportData = DEV_DATA.activityLogs.map(log => ({
            Action: log.action,
            Type: log.entity_type,
            Date: new Date(log.created_at).toLocaleString()
          }));
          title = 'Activity';
          break;
      }

      if (exportData.length === 0) {
        toast.error('No data available to export');
        return;
      }

      switch (format) {
        case 'csv':
          exportHelpers.toCSV(exportData);
          toast.success(`${title} exported as CSV`);
          break;
        case 'excel':
          exportHelpers.toExcel(exportData);
          toast.success(`${title} exported as Excel`);
          break;
        case 'pdf':
          exportHelpers.toPDF(exportData);
          toast.success(`${title} exported as PDF`);
          break;
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export data');
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'venues':
        return <DevicesView devices={DEV_DATA.devices} />;
      case 'devices':
        return <DevicesView devices={DEV_DATA.devices} />;
      case 'earnings':
        return <EarningsView 
          totalEarnings={DEV_DATA.totalEarnings}
          monthlyEarnings={DEV_DATA.monthlyEarnings}
          transactions={DEV_DATA.transactions}
        />;
      case 'activity':
        return <ActivityView activityLogs={DEV_DATA.activityLogs} />;
      case 'settings':
        return <SettingsView userData={DEV_USER} />;
      default:
        return (
          <div className="space-y-6">
            {/* Company Name */}
            <h2 className="text-xl font-semibold text-gray-400">Company Name</h2>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              <div 
                onClick={() => handleBoxClick('venues')}
                className="bg-[#1a1a1a] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-400">Venues</h3>
                  <MapPin className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-2xl font-bold">{DEV_DATA.stats.totalVenues}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-gray-400">Active: {DEV_DATA.stats.activeVenues}</span>
                </div>
              </div>

              <div 
                onClick={() => handleBoxClick('devices')}
                className="bg-[#1a1a1a] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-400">Devices</h3>
                  <Wifi className="h-5 w-5 text-blue-500" />
                </div>
                <p className="text-2xl font-bold">{DEV_DATA.stats.totalDevices}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm text-gray-400">Active: {DEV_DATA.stats.activeDevices}</span>
                </div>
              </div>

              <div 
                onClick={() => handleBoxClick('activity')}
                className="bg-[#1a1a1a] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-400">Sessions</h3>
                  <Activity className="h-5 w-5 text-purple-500" />
                </div>
                <p className="text-2xl font-bold">{DEV_DATA.stats.totalSessions}</p>
              </div>

              <div 
                onClick={() => handleBoxClick('activity')}
                className="bg-[#1a1a1a] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-400">Users</h3>
                  <Activity className="h-5 w-5 text-green-500" />
                </div>
                <p className="text-2xl font-bold">{DEV_DATA.stats.totalUsers}</p>
              </div>

              <div 
                onClick={() => handleBoxClick('activity')}
                className="bg-[#1a1a1a] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-400">Rejects</h3>
                  <Activity className="h-5 w-5 text-red-500" />
                </div>
                <p className="text-2xl font-bold">{DEV_DATA.stats.totalRejects}</p>
              </div>

              <div 
                onClick={() => handleBoxClick('activity')}
                className="bg-[#1a1a1a] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-400">Total GBs</h3>
                  <BarChart2 className="h-5 w-5 text-yellow-500" />
                </div>
                <p className="text-2xl font-bold">{DEV_DATA.stats.totalDataTransferred.toFixed(2)}</p>
              </div>

              <div 
                onClick={() => handleBoxClick('earnings')}
                className="bg-[#1a1a1a] p-6 rounded-lg cursor-pointer hover:bg-[#2a2a2a]"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-400">Total Earnings</h3>
                  <Wallet className="h-5 w-5 text-green-500" />
                </div>
                <p className="text-2xl font-bold">${DEV_DATA.totalEarnings}</p>
              </div>
            </div>

            {/* Recent Activity and Earnings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Recent Earnings</h3>
                  <button 
                    onClick={() => handleBoxClick('earnings')}
                    className="text-sm text-blue-500 hover:text-blue-400"
                  >
                    View All →
                  </button>
                </div>
                <div className="space-y-4">
                  {DEV_DATA.transactions.map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${
                          tx.type === 'reward' ? 'bg-green-500/10' : 'bg-blue-500/10'
                        }`}>
                          <Activity className={`h-4 w-4 ${
                            tx.type === 'reward' ? 'text-green-500' : 'text-blue-500'
                          }`} />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{tx.type}</p>
                          <p className="text-xs text-gray-400">
                            {new Date(tx.created_at).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <span className={`text-sm ${
                        tx.type === 'reward' ? 'text-green-500' : ''
                      }`}>
                        {tx.type === 'reward' ? '+' : '-'}{tx.amount} {tx.currency}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#1a1a1a] p-6 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Recent Activity</h3>
                  <button 
                    onClick={() => handleBoxClick('activity')}
                    className="text-sm text-blue-500 hover:text-blue-400"
                  >
                    View All →
                  </button>
                </div>
                <div className="space-y-4">
                  {DEV_DATA.activityLogs.map((log) => (
                    <div key={log.id} className="flex items-start space-x-3">
                      <div className="bg-blue-500/10 p-2 rounded-lg">
                        <Activity className="h-4 w-4 text-blue-500" />
                      </div>
                      <div>
                        <p className="text-sm">{log.action}</p>
                        <p className="text-xs text-gray-400">
                          {new Date(log.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <header className="bg-[#1a1a1a] border-b border-[#2a2a2a] sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Signal className="h-6 w-6 text-blue-500" />
              <h1 className="text-xl font-semibold">Dashboard</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative" ref={exportMenuRef}>
                <button 
                  ref={exportButtonRef}
                  onClick={() => setShowExportMenu(!showExportMenu)}
                  className="p-2 hover:bg-[#2a2a2a] rounded-lg flex items-center space-x-2"
                >
                  <Download className="h-5 w-5" />
                  <span className="hidden md:inline">Export</span>
                </button>
                
                {showExportMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-lg py-1">
                    <button
                      onClick={() => handleExport('csv')}
                      className="w-full px-4 py-2 text-left hover:bg-[#2a2a2a] flex items-center space-x-2"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Export as CSV</span>
                    </button>
                    <button
                      onClick={() => handleExport('excel')}
                      className="w-full px-4 py-2 text-left hover:bg-[#2a2a2a] flex items-center space-x-2"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Export as Excel</span>
                    </button>
                    <button
                      onClick={() => handleExport('pdf')}
                      className="w-full px-4 py-2 text-left hover:bg-[#2a2a2a] flex items-center space-x-2"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Export as PDF</span>
                    </button>
                    <label className="w-full px-4 py-2 text-left hover:bg-[#2a2a2a] flex items-center space-x-2 cursor-pointer">
                      <Upload className="h-4 w-4" />
                      <span>Upload File</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={() => {/* Handle file upload */}}
                        accept=".csv,.xlsx,.xls"
                      />
                    </label>
                  </div>
                )}
              </div>

              <div className="relative" ref={notificationsRef}>
                <button 
                  ref={notificationsButtonRef}
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 hover:bg-[#2a2a2a] rounded-lg relative"
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-lg">
                    <div className="p-4 border-b border-[#2a2a2a]">
                      <h3 className="font-semibold">Notifications</h3>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div 
                          key={notification.id}
                          onClick={() => handleNotificationClick(notification.id)}
                          className={`p-4 border-b border-[#2a2a2a] hover:bg-[#2a2a2a] cursor-pointer ${
                            notification.unread ? 'bg-[#2a2a2a]/50' : ''
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            {notification.type === 'profile' && (
                              <UserPlus className="h-5 w-5 text-blue-500" />
                            )}
                            {notification.type === 'device' && (
                              <Wifi className="h-5 w-5 text-red-500" />
                            )}
                            {notification.type === 'earnings' && (
                              <Wallet className="h-5 w-5 text-green-500" />
                            )}
                            <div className="flex-1">
                              <p className={`text-sm ${notification.unread ? 'font-semibold' : ''}`}>
                                {notification.message}
                              </p>
                              <p className="text-xs text-gray-400 mt-1">
                                {notification.time}
                              </p>
                            </div>
                            {notification.unread && (
                              <div className="h-2 w-2 bg-blue-500 rounded-full"></div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 border-t border-[#2a2a2a]">
                      <button 
                        onClick={handleMarkAllAsRead}
                        className="text-sm text-blue-500 hover:text-blue-400"
                      >
                        Mark all as read
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative" ref={userMenuRef}>
                <button 
                  ref={userMenuButtonRef}
                  onClick={() => setShowMobileMenu(!showMobileMenu)}
                  className="flex items-center space-x-2 p-2 hover:bg-[#2a2a2a] rounded-lg"
                >
                  <span>{DEV_USER.profile.username}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>
                {showMobileMenu && (
                  <div className="absolute right-0 mt-2 w-48 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-lg">
                    <div className="py-1">
                      <button
                        onClick={handleSignOut}
                        className="w-full px-4 py-2 text-left hover:bg-[#2a2a2a] flex items-center space-x-2"
                      >
                        <LogOut className="h-4 w-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <ProfileCompletionChecklist
          profile={{
            username: DEV_USER.profile.username,
            email: DEV_USER.email,
            phone_number: DEV_USER.profile.phone_number,
            business_type: DEV_USER.profile.business_type,
            company_name: DEV_USER.profile.company_name
          }}
          onNavigateToSection={(section) => {
            setActiveTab('settings');
            setTimeout(() => {
              const element = document.getElementById(section);
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }, 100);
          }}
        />

        <div className="flex space-x-4 mb-8 overflow-x-auto mt-6">
          {[
            { id: 'overview', label: 'Overview', icon: Activity },
            { id: 'venues', label: 'Venues', icon: MapPin },
            { id: 'devices', label: 'Devices', icon: Wifi },
            { id: 'earnings', label: 'Earnings', icon: Wallet },
            { id: 'activity', label: 'Activity', icon: Calendar },
            { id: 'settings', label: 'Settings', icon: Settings }
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap ${
                activeTab === id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-400 hover:bg-[#2a2a2a]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {renderContent()}
      </div>
    </div>
  );
}

export default Dashboard;