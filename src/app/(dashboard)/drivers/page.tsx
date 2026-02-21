'use client';

import { useState } from 'react';
import { MapPin, Truck, Users, Wrench, AlertTriangle, Eye, Filter, Search, Phone, Mail, Calendar, Clock, Star } from 'lucide-react';

interface Driver {
  id: string;
  name: string;
  phone: string;
  email: string;
  licenseNumber: string;
  licenseExpiry: string;
  experience: number;
  rating: number;
  status: 'active' | 'on_leave' | 'inactive';
  currentTrip?: string;
  totalTrips: number;
  totalDistance: number;
  totalEarnings: number;
  lastActive: string;
}

const drivers: Driver[] = [
  {
    id: 'DRV-001',
    name: 'John Doe',
    phone: '+91 98765 43210',
    email: 'john.doe@fleetflow.com',
    licenseNumber: 'MH0123456789',
    licenseExpiry: '2025-08-15',
    experience: 8,
    rating: 4.8,
    status: 'active',
    currentTrip: 'TRP-002',
    totalTrips: 245,
    totalDistance: 125000,
    totalEarnings: 850000,
    lastActive: '2024-02-21 10:30'
  },
  {
    id: 'DRV-002',
    name: 'Jane Smith',
    phone: '+91 98765 43211',
    email: 'jane.smith@fleetflow.com',
    licenseNumber: 'DL0123456789',
    licenseExpiry: '2024-12-20',
    experience: 6,
    rating: 4.6,
    status: 'active',
    currentTrip: 'TRP-002',
    totalTrips: 189,
    totalDistance: 98000,
    totalEarnings: 720000,
    lastActive: '2024-02-21 08:15'
  },
  {
    id: 'DRV-003',
    name: 'Mike Johnson',
    phone: '+91 98765 43212',
    email: 'mike.johnson@fleetflow.com',
    licenseNumber: 'KA0123456789',
    licenseExpiry: '2025-03-10',
    experience: 12,
    rating: 4.9,
    status: 'active',
    totalTrips: 420,
    totalDistance: 180000,
    totalEarnings: 1250000,
    lastActive: '2024-02-20 18:45'
  },
  {
    id: 'DRV-004',
    name: 'Sarah Wilson',
    phone: '+91 98765 43213',
    email: 'sarah.wilson@fleetflow.com',
    licenseNumber: 'TN0123456789',
    licenseExpiry: '2024-11-05',
    experience: 4,
    rating: 4.4,
    status: 'on_leave',
    totalTrips: 98,
    totalDistance: 45000,
    totalEarnings: 380000,
    lastActive: '2024-02-18 14:20'
  },
  {
    id: 'DRV-005',
    name: 'Raj Patel',
    phone: '+91 98765 43214',
    email: 'raj.patel@fleetflow.com',
    licenseNumber: 'GJ0123456789',
    licenseExpiry: '2025-06-22',
    experience: 9,
    rating: 4.7,
    status: 'active',
    totalTrips: 312,
    totalDistance: 145000,
    totalEarnings: 980000,
    lastActive: '2024-02-21 09:00'
  },
];

const driverStatuses: Record<Driver['status'], { color: string; label: string }> = {
  active: { color: 'bg-accent-green', label: 'Active' },
  on_leave: { color: 'bg-warning', label: 'On Leave' },
  inactive: { color: 'bg-slate-500', label: 'Inactive' },
};

export default function Drivers() {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredDrivers = drivers.filter(driver => {
    const matchesStatus = filter === 'all' || driver.status === filter;
    const matchesSearch = driver.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         driver.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         driver.email.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const activeDrivers = filteredDrivers.filter(d => d.status === 'active').length;
  const avgRating = (filteredDrivers.reduce((sum, d) => sum + d.rating, 0) / filteredDrivers.length).toFixed(1);
  const totalEarnings = filteredDrivers.reduce((sum, d) => sum + d.totalEarnings, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-slate-900">Driver Management</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent-green rounded-full"></div>
              <span className="text-sm text-slate-600">{activeDrivers} Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-sm text-slate-600">{filteredDrivers.filter(d => d.status === 'on_leave').length} On Leave</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-slate-500 rounded-full"></div>
              <span className="text-sm text-slate-600">{filteredDrivers.filter(d => d.status === 'inactive').length} Inactive</span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Total Drivers</div>
            <div className="text-lg font-bold text-slate-900">{filteredDrivers.length}</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Average Rating</div>
            <div className="text-lg font-bold text-accent-green flex items-center">
              <Star className="w-4 h-4 mr-1 fill-current" />
              {avgRating}
            </div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Total Earnings</div>
            <div className="text-lg font-bold text-corporate-blue">₹{(totalEarnings / 100000).toFixed(1)}L</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Active Drivers</div>
            <div className="text-lg font-bold text-slate-900">{activeDrivers}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search drivers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-corporate-blue"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-corporate-blue"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="on_leave">On Leave</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Driver Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDrivers.map((driver) => (
          <div
            key={driver.id}
            onClick={() => setSelectedDriver(driver)}
            className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6 hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-corporate-blue rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{driver.name}</h3>
                  <p className="text-sm text-slate-600">{driver.id}</p>
                </div>
              </div>
              <span className={`px-2 py-1 text-xs rounded-full ${driverStatuses[driver.status].color} text-white`}>
                {driverStatuses[driver.status].label}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Rating</span>
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                  <span className="text-sm font-medium">{driver.rating}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Experience</span>
                <span className="text-sm font-medium">{driver.experience} years</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">Total Trips</span>
                <span className="text-sm font-medium">{driver.totalTrips}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-600">License Expiry</span>
                <span className={`text-sm font-medium ${
                  new Date(driver.licenseExpiry) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) ?
                  'text-danger' : 'text-accent-green'
                }`}>
                  {driver.licenseExpiry}
                </span>
              </div>

              {driver.currentTrip && (
                <div className="mt-4 p-3 bg-corporate-blue/10 rounded-lg">
                  <div className="text-sm text-slate-600 mb-1">Current Trip</div>
                  <div className="text-sm font-medium text-corporate-blue">{driver.currentTrip}</div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Driver Details Modal */}
      {selectedDriver && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-enterprise max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900">Driver Details - {selectedDriver.name}</h3>
                <button
                  onClick={() => setSelectedDriver(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Driver ID:</span>
                    <span className="text-slate-900 font-medium">{selectedDriver.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Phone:</span>
                    <span className="text-slate-900 font-medium">{selectedDriver.phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Email:</span>
                    <span className="text-slate-900 font-medium">{selectedDriver.email}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">License Number:</span>
                    <span className="text-slate-900 font-medium">{selectedDriver.licenseNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">License Expiry:</span>
                    <span className={`font-medium ${
                      new Date(selectedDriver.licenseExpiry) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) ?
                      'text-danger' : 'text-accent-green'
                    }`}>
                      {selectedDriver.licenseExpiry}
                    </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Experience:</span>
                    <span className="text-slate-900 font-medium">{selectedDriver.experience} years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Rating:</span>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                      <span className="text-slate-900 font-medium">{selectedDriver.rating}</span>
                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Status:</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${driverStatuses[selectedDriver.status].color} text-white`}>
                      {driverStatuses[selectedDriver.status].label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Last Active:</span>
                    <span className="text-slate-900 font-medium">{selectedDriver.lastActive}</span>
                  </div>
                  {selectedDriver.currentTrip && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Current Trip:</span>
                      <span className="text-corporate-blue font-medium">{selectedDriver.currentTrip}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Performance Stats */}
              <div className="bg-slate-50 rounded-lg p-4">
                <h4 className="text-lg font-semibold text-slate-900 mb-4">Performance Statistics</h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-corporate-blue">{selectedDriver.totalTrips}</div>
                    <div className="text-sm text-slate-600">Total Trips</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-green">{(selectedDriver.totalDistance / 1000).toFixed(0)}K</div>
                    <div className="text-sm text-slate-600">Km Driven</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-warning">₹{(selectedDriver.totalEarnings / 100000).toFixed(1)}L</div>
                    <div className="text-sm text-slate-600">Total Earnings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
