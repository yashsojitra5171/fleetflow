'use client';

import { useState } from 'react';
import { MapPin, Truck, Users, Wrench, AlertTriangle, Eye, Filter, Search, Settings, User, Bell, Shield, Database, Palette, Globe } from 'lucide-react';

interface SettingSection {
  id: string;
  title: string;
  description: string;
  icon: any;
  settings: Setting[];
}

interface Setting {
  id: string;
  label: string;
  type: 'toggle' | 'select' | 'input' | 'textarea';
  value: any;
  options?: { value: string; label: string }[];
  description?: string;
}

const settingSections: SettingSection[] = [
  {
    id: 'profile',
    title: 'Profile Settings',
    description: 'Manage your account information and preferences',
    icon: User,
    settings: [
      {
        id: 'name',
        label: 'Full Name',
        type: 'input',
        value: 'Fleet Manager',
        description: 'Your display name'
      },
      {
        id: 'email',
        label: 'Email Address',
        type: 'input',
        value: 'admin@fleetflow.ai',
        description: 'Primary email for notifications'
      },
      {
        id: 'timezone',
        label: 'Timezone',
        type: 'select',
        value: 'IST',
        options: [
          { value: 'IST', label: 'India Standard Time (IST)' },
          { value: 'UTC', label: 'Coordinated Universal Time (UTC)' },
          { value: 'EST', label: 'Eastern Standard Time (EST)' },
          { value: 'PST', label: 'Pacific Standard Time (PST)' }
        ],
        description: 'Timezone for reports and scheduling'
      }
    ]
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Configure alerts and notification preferences',
    icon: Bell,
    settings: [
      {
        id: 'maintenance_alerts',
        label: 'Maintenance Alerts',
        type: 'toggle',
        value: true,
        description: 'Get notified when vehicles need maintenance'
      },
      {
        id: 'trip_updates',
        label: 'Trip Updates',
        type: 'toggle',
        value: true,
        description: 'Receive notifications for trip status changes'
      },
      {
        id: 'fuel_alerts',
        label: 'Fuel Alerts',
        type: 'toggle',
        value: false,
        description: 'Alerts when fuel levels are low'
      },
      {
        id: 'driver_notifications',
        label: 'Driver Notifications',
        type: 'toggle',
        value: true,
        description: 'Important driver-related updates'
      },
      {
        id: 'email_frequency',
        label: 'Email Frequency',
        type: 'select',
        value: 'daily',
        options: [
          { value: 'immediate', label: 'Immediate' },
          { value: 'hourly', label: 'Hourly Digest' },
          { value: 'daily', label: 'Daily Summary' },
          { value: 'weekly', label: 'Weekly Report' }
        ],
        description: 'How often to receive email notifications'
      }
    ]
  },
  {
    id: 'fleet',
    title: 'Fleet Configuration',
    description: 'Configure fleet management settings and parameters',
    icon: Truck,
    settings: [
      {
        id: 'auto_maintenance',
        label: 'Automatic Maintenance Scheduling',
        type: 'toggle',
        value: true,
        description: 'Automatically schedule maintenance based on usage'
      },
      {
        id: 'fuel_tracking',
        label: 'Real-time Fuel Tracking',
        type: 'toggle',
        value: true,
        description: 'Monitor fuel levels in real-time'
      },
      {
        id: 'gps_tracking',
        label: 'GPS Tracking',
        type: 'select',
        value: 'high',
        options: [
          { value: 'low', label: 'Low (5 min intervals)' },
          { value: 'medium', label: 'Medium (2 min intervals)' },
          { value: 'high', label: 'High (30 sec intervals)' },
          { value: 'realtime', label: 'Real-time' }
        ],
        description: 'GPS location update frequency'
      },
      {
        id: 'speed_limits',
        label: 'Speed Limit Alerts',
        type: 'toggle',
        value: true,
        description: 'Alert when vehicles exceed speed limits'
      },
      {
        id: 'geofencing',
        label: 'Geofencing',
        type: 'toggle',
        value: false,
        description: 'Set up geographical boundaries for vehicles'
      }
    ]
  },
  {
    id: 'security',
    title: 'Security & Privacy',
    description: 'Manage security settings and data privacy',
    icon: Shield,
    settings: [
      {
        id: 'two_factor',
        label: 'Two-Factor Authentication',
        type: 'toggle',
        value: false,
        description: 'Add an extra layer of security to your account'
      },
      {
        id: 'session_timeout',
        label: 'Session Timeout',
        type: 'select',
        value: '30',
        options: [
          { value: '15', label: '15 minutes' },
          { value: '30', label: '30 minutes' },
          { value: '60', label: '1 hour' },
          { value: '240', label: '4 hours' },
          { value: 'never', label: 'Never' }
        ],
        description: 'Automatically log out after inactivity'
      },
      {
        id: 'data_retention',
        label: 'Data Retention Period',
        type: 'select',
        value: '365',
        options: [
          { value: '90', label: '90 days' },
          { value: '180', label: '6 months' },
          { value: '365', label: '1 year' },
          { value: '730', label: '2 years' },
          { value: 'forever', label: 'Forever' }
        ],
        description: 'How long to keep historical data'
      },
      {
        id: 'audit_logs',
        label: 'Audit Logs',
        type: 'toggle',
        value: true,
        description: 'Keep detailed logs of all system activities'
      }
    ]
  },
  {
    id: 'appearance',
    title: 'Appearance',
    description: 'Customize the look and feel of your dashboard',
    icon: Palette,
    settings: [
      {
        id: 'theme',
        label: 'Theme',
        type: 'select',
        value: 'light',
        options: [
          { value: 'light', label: 'Light' },
          { value: 'dark', label: 'Dark' },
          { value: 'auto', label: 'Auto (System)' }
        ],
        description: 'Choose your preferred color theme'
      },
      {
        id: 'language',
        label: 'Language',
        type: 'select',
        value: 'en',
        options: [
          { value: 'en', label: 'English' },
          { value: 'hi', label: 'Hindi' },
          { value: 'mr', label: 'Marathi' },
          { value: 'te', label: 'Telugu' },
          { value: 'ta', label: 'Tamil' }
        ],
        description: 'Interface language'
      },
      {
        id: 'date_format',
        label: 'Date Format',
        type: 'select',
        value: 'DD/MM/YYYY',
        options: [
          { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
          { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
          { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' }
        ],
        description: 'Preferred date format'
      },
      {
        id: 'currency',
        label: 'Currency',
        type: 'select',
        value: 'INR',
        options: [
          { value: 'INR', label: 'Indian Rupee (₹)' },
          { value: 'USD', label: 'US Dollar ($)' },
          { value: 'EUR', label: 'Euro (€)' },
          { value: 'GBP', label: 'British Pound (£)' }
        ],
        description: 'Display currency for financial data'
      }
    ]
  },
  {
    id: 'system',
    title: 'System Settings',
    description: 'Advanced system configuration and maintenance',
    icon: Database,
    settings: [
      {
        id: 'backup_frequency',
        label: 'Backup Frequency',
        type: 'select',
        value: 'daily',
        options: [
          { value: 'hourly', label: 'Hourly' },
          { value: 'daily', label: 'Daily' },
          { value: 'weekly', label: 'Weekly' },
          { value: 'monthly', label: 'Monthly' }
        ],
        description: 'How often to create data backups'
      },
      {
        id: 'api_rate_limit',
        label: 'API Rate Limit',
        type: 'select',
        value: '1000',
        options: [
          { value: '100', label: '100 requests/hour' },
          { value: '500', label: '500 requests/hour' },
          { value: '1000', label: '1000 requests/hour' },
          { value: '5000', label: '5000 requests/hour' }
        ],
        description: 'Maximum API requests per hour'
      },
      {
        id: 'maintenance_mode',
        label: 'Maintenance Mode',
        type: 'toggle',
        value: false,
        description: 'Put the system in maintenance mode'
      }
    ]
  }
];

export default function Settings() {
  const [activeSection, setActiveSection] = useState<string>('profile');
  const [settings, setSettings] = useState<any>({});

  const updateSetting = (sectionId: string, settingId: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        [settingId]: value
      }
    }));
  };

  const getSettingValue = (sectionId: string, settingId: string, defaultValue: any) => {
    return settings[sectionId]?.[settingId] ?? defaultValue;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <h2 className="text-3xl font-bold text-slate-900">Settings</h2>
        <p className="text-slate-600 mt-2">Manage your account preferences and system configuration</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Settings Navigation */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-4">
            <nav className="space-y-1">
              {settingSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    activeSection === section.id
                      ? 'bg-corporate-blue text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <section.icon className={`w-5 h-5 mr-3 ${
                    activeSection === section.id ? 'text-white' : 'text-slate-500'
                  }`} />
                  {section.title}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
            {settingSections.map((section) => (
              activeSection === section.id && (
                <div key={section.id}>
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-slate-900 flex items-center">
                      <section.icon className="w-6 h-6 mr-3 text-corporate-blue" />
                      {section.title}
                    </h3>
                    <p className="text-slate-600 mt-1">{section.description}</p>
                  </div>

                  <div className="space-y-6">
                    {section.settings.map((setting) => (
                      <div key={setting.id} className="flex items-center justify-between py-4 border-b border-slate-100 last:border-b-0">
                        <div className="flex-1">
                          <label className="text-sm font-medium text-slate-900 block mb-1">
                            {setting.label}
                          </label>
                          {setting.description && (
                            <p className="text-xs text-slate-600">{setting.description}</p>
                          )}
                        </div>

                        <div className="ml-6">
                          {setting.type === 'toggle' && (
                            <button
                              onClick={() => updateSetting(section.id, setting.id, !getSettingValue(section.id, setting.id, setting.value))}
                              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                                getSettingValue(section.id, setting.id, setting.value)
                                  ? 'bg-corporate-blue'
                                  : 'bg-slate-200'
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                                  getSettingValue(section.id, setting.id, setting.value)
                                    ? 'translate-x-6'
                                    : 'translate-x-1'
                                }`}
                              />
                            </button>
                          )}

                          {setting.type === 'select' && (
                            <select
                              value={getSettingValue(section.id, setting.id, setting.value)}
                              onChange={(e) => updateSetting(section.id, setting.id, e.target.value)}
                              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-corporate-blue"
                            >
                              {setting.options?.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          )}

                          {setting.type === 'input' && (
                            <input
                              type="text"
                              value={getSettingValue(section.id, setting.id, setting.value)}
                              onChange={(e) => updateSetting(section.id, setting.id, e.target.value)}
                              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-corporate-blue"
                            />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-slate-200">
                    <div className="flex justify-end space-x-4">
                      <button className="px-4 py-2 text-slate-600 hover:text-slate-900 font-medium">
                        Cancel
                      </button>
                      <button className="px-4 py-2 bg-corporate-blue text-white rounded-lg hover:bg-corporate-blue/90 font-medium">
                        Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      </div>

      {/* System Information */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-6">System Information</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-corporate-blue">v2.1.0</div>
            <div className="text-sm text-slate-600">Version</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-accent-green">99.9%</div>
            <div className="text-sm text-slate-600">Uptime</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning">24/7</div>
            <div className="text-sm text-slate-600">Support</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-slate-900">2024</div>
            <div className="text-sm text-slate-600">Last Updated</div>
          </div>
        </div>
      </div>
    </div>
  );
}
