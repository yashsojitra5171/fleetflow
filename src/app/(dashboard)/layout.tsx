'use client';

import Link from 'next/link';
import { LayoutDashboard, Car, Truck, Wrench, Receipt, BarChart3, Users, Bell, User, Plus, Settings, FileText } from 'lucide-react';
import { useState } from 'react';

const menuItems = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Fleet', href: '/fleet', icon: Car },
  { name: 'Trips', href: '/trips', icon: Truck },
  { name: 'Drivers', href: '/drivers', icon: Users },
  { name: 'Maintenance', href: '/maintenance', icon: Wrench },
  { name: 'Expenses', href: '/expenses', icon: Receipt },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Reports', href: '/reports', icon: FileText },
  { name: 'Settings', href: '/settings', icon: Settings },
];

const notifications = [
  { id: 1, type: 'maintenance', message: 'Vehicle TRK-005 entered maintenance mode', time: '2 min ago', read: false },
  { id: 2, type: 'license', message: 'Driver license expiring in 7 days', time: '15 min ago', read: false },
  { id: 3, type: 'trip', message: 'Trip TRP-012 completed successfully', time: '1 hour ago', read: true },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="min-h-screen bg-primary-bg font-inter">
      {/* Fixed Sidebar */}
      <div className="fixed left-0 top-0 z-40 h-screen w-64 bg-card-bg border-r border-border-color">
        {/* Logo */}
        <div className="flex items-center px-6 py-4 border-b border-border-color">
          <div className="w-8 h-8 bg-primary-blue rounded-lg flex items-center justify-center">
            <Truck className="w-5 h-5 text-white" />
          </div>
          <span className="ml-3 text-xl font-bold text-primary-text">FleetFlow AI</span>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4">
          <div className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="group flex items-center px-3 py-2 text-sm font-medium rounded-lg text-secondary-text hover:bg-row-hover hover:text-primary-text transition-colors"
              >
                <item.icon className="w-5 h-5 mr-3 text-muted-text group-hover:text-primary-blue transition-colors" />
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <div className="pl-64">
        {/* Top Bar */}
        <div className="bg-card-bg shadow-soft border-b border-border-color px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary-text">Command Center</h1>
            </div>

            <div className="flex items-center space-x-4">
              {/* Global Search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search fleet..."
                  className="w-64 pl-10 pr-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text placeholder-muted-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-muted-text" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Notification Bell */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2 text-secondary-text hover:text-primary-text hover:bg-row-hover rounded-lg transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {notifications.filter(n => !n.read).length > 0 && (
                    <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-critical"></span>
                  )}
                </button>

                {/* Notification Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-card-bg rounded-lg shadow-card border border-border-color z-50">
                    <div className="p-4 border-b border-border-color">
                      <h3 className="text-sm font-medium text-primary-text">Notifications</h3>
                    </div>
                    <div className="max-h-64 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div key={notification.id} className={`p-4 border-b border-border-color hover:bg-row-hover transition-colors ${!notification.read ? 'bg-primary-blue-bg' : ''}`}>
                          <div className="flex items-start space-x-3">
                            <div className={`w-2 h-2 rounded-full mt-2 ${
                              notification.type === 'maintenance' ? 'bg-warning' :
                              notification.type === 'license' ? 'bg-critical' :
                              'bg-success'
                            }`}></div>
                            <div className="flex-1">
                              <p className="text-sm text-primary-text">{notification.message}</p>
                              <p className="text-xs text-muted-text">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Add Button */}
              <button className="inline-flex items-center px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue-hover transition-colors font-medium">
                <Plus className="w-4 h-4 mr-2" />
                Add
              </button>

              {/* User Profile */}
              <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-border-color">
                <div className="w-8 h-8 bg-primary-blue rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium text-primary-text">Fleet Manager</div>
                  <div className="text-xs text-muted-text">admin@fleetflow.ai</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
