'use client';

import { useState } from 'react';
import { MapPin, Truck, Users, Wrench, AlertTriangle, Eye, Filter, Search, ChevronDown, Clock, Fuel, Weight } from 'lucide-react';

interface Vehicle {
  id: string;
  type: string;
  status: 'active' | 'on_trip' | 'maintenance' | 'inactive';
  driver: string;
  location: string;
  speed: number;
  fuel: number;
  maintenance: string;
  latitude: number;
  longitude: number;
  cargoWeight: number;
  tripStatus: string;
  eta: string;
  origin: string;
  destination: string;
  predictiveStatus: 'healthy' | 'service_soon' | 'critical';
}

const vehicles: Vehicle[] = [
  { id: 'TRK-001', type: 'Truck', status: 'active', driver: 'John Doe', location: 'Downtown', speed: 45, fuel: 75, maintenance: 'Good', latitude: 19.0760, longitude: 72.8777, cargoWeight: 0, tripStatus: 'Available', eta: '-', origin: '-', destination: '-', predictiveStatus: 'healthy' },
  { id: 'VAN-002', type: 'Van', status: 'on_trip', driver: 'Jane Smith', location: 'Highway', speed: 65, fuel: 60, maintenance: 'Service Due', latitude: 28.7041, longitude: 77.1025, cargoWeight: 850, tripStatus: 'En Route', eta: '2h 30m', origin: 'Delhi', destination: 'Noida', predictiveStatus: 'service_soon' },
  { id: 'TRK-003', type: 'Truck', status: 'maintenance', driver: 'Mike Johnson', location: 'Garage', speed: 0, fuel: 90, maintenance: 'In Shop', latitude: 12.9716, longitude: 77.5946, cargoWeight: 0, tripStatus: 'Maintenance', eta: '-', origin: '-', destination: '-', predictiveStatus: 'critical' },
  { id: 'VAN-004', type: 'Van', status: 'active', driver: 'Sarah Wilson', location: 'Airport', speed: 35, fuel: 80, maintenance: 'Good', latitude: 13.0827, longitude: 80.2707, cargoWeight: 0, tripStatus: 'Available', eta: '-', origin: '-', destination: '-', predictiveStatus: 'healthy' },
];

const vehicleStatuses: Record<Vehicle['status'], { color: string; label: string }> = {
  active: { color: 'bg-success', label: 'Active' },
  on_trip: { color: 'bg-on-trip', label: 'On Trip' },
  maintenance: { color: 'bg-warning', label: 'Maintenance' },
  inactive: { color: 'bg-slate-500', label: 'Inactive' },
};

export default function Fleet() {
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [regionFilter, setRegionFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredVehicles = vehicles.filter(vehicle => {
    const matchesStatus = filter === 'all' || vehicle.status === filter;
    const matchesRegion = regionFilter === 'all' || vehicle.location.toLowerCase().includes(regionFilter.toLowerCase());
    const matchesType = typeFilter === 'all' || vehicle.type.toLowerCase() === typeFilter.toLowerCase();
    const matchesSearch = vehicle.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vehicle.driver.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesRegion && matchesType && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-primary-text">Live Fleet Tracking</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-sm text-secondary-text">{filteredVehicles.filter(v => v.status === 'active').length} Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-on-trip rounded-full"></div>
              <span className="text-sm text-secondary-text">{filteredVehicles.filter(v => v.status === 'on_trip').length} On Trip</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-sm text-secondary-text">{filteredVehicles.filter(v => v.status === 'maintenance').length} Maintenance</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-text w-4 h-4" />
            <input
              type="text"
              placeholder="Search vehicle ID..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text placeholder-muted-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
            />
          </div>
          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            className="px-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
          >
            <option value="all">All Regions</option>
            <option value="mumbai">Mumbai</option>
            <option value="delhi">Delhi</option>
            <option value="bangalore">Bangalore</option>
            <option value="chennai">Chennai</option>
          </select>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="on_trip">On Trip</option>
            <option value="maintenance">Maintenance</option>
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
          >
            <option value="all">All Types</option>
            <option value="truck">Truck</option>
            <option value="van">Van</option>
          </select>
          <button className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue-hover transition-colors font-medium">
            <Filter className="w-4 h-4 inline mr-2" />
            Apply
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2">
          <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6 h-[600px] relative overflow-hidden">
            <h3 className="text-xl font-semibold text-primary-text mb-4">Fleet Map</h3>

            {/* Map Placeholder */}
            <div className="h-full bg-section-bg rounded-xl border-2 border-dashed border-border-color relative">
              {/* Map Grid Background */}
              <div className="absolute inset-0 opacity-10">
                <svg width="100%" height="100%" viewBox="0 0 400 300">
                  <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#64748b" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* Route Lines */}
              {filteredVehicles.filter(v => v.status === 'on_trip').map((vehicle, index) => (
                <svg key={`route-${vehicle.id}`} className="absolute inset-0 w-full h-full">
                  <defs>
                    <linearGradient id={`routeGradient-${vehicle.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="transparent" />
                      <stop offset="50%" stopColor="#2563EB" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                  </defs>
                  <path
                    d={`M ${50 + index * 50} ${100 + index * 30} Q ${150 + index * 30} ${80 + index * 20} ${250 + index * 20} ${120 + index * 25}`}
                    stroke={`url(#routeGradient-${vehicle.id})`}
                    strokeWidth="3"
                    fill="none"
                    opacity="0.7"
                    className="animate-pulse"
                  />
                </svg>
              ))}

              {/* Vehicle Markers */}
              {filteredVehicles.map((vehicle, index) => (
                <button
                  key={vehicle.id}
                  onClick={() => setSelectedVehicle(vehicle)}
                  className={`absolute w-8 h-8 rounded-full border-2 border-card-bg shadow-md transform hover:scale-110 transition-all duration-200 ${
                    vehicleStatuses[vehicle.status].color
                  }`}
                  style={{
                    left: `${20 + (index * 20)}%`,
                    top: `${20 + (index * 15)}%`,
                  }}
                >
                  <Truck className="w-4 h-4 text-white mx-auto" />
                </button>
              ))}

              {/* Map Legend */}
              <div className="absolute top-4 left-4 bg-card-bg/90 backdrop-blur-glass rounded-lg p-3 shadow-card border border-border-color">
                <div className="text-sm font-medium text-primary-text mb-2">Legend</div>
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-success rounded-full"></div>
                    <span className="text-xs text-secondary-text">Active</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-on-trip rounded-full"></div>
                    <span className="text-xs text-secondary-text">On Trip</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-warning rounded-full"></div>
                    <span className="text-xs text-secondary-text">Maintenance</span>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-4 left-4 text-center">
                <MapPin className="w-6 h-6 text-muted-text mx-auto mb-1" />
                <p className="text-sm text-secondary-text">Real-time GPS Tracking</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Vehicle List */}
          <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
            <h3 className="text-lg font-semibold text-primary-text mb-4">Vehicle List</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border-color">
                    <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Vehicle ID</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Driver</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Location</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Predictive Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-color">
                  {filteredVehicles.map((vehicle) => (
                    <tr
                      key={vehicle.id}
                      onClick={() => setSelectedVehicle(vehicle)}
                      className="hover:bg-row-hover cursor-pointer transition-colors"
                    >
                      <td className="py-3 px-4 text-sm font-medium text-primary-text">{vehicle.id}</td>
                      <td className="py-3 px-4 text-sm text-secondary-text">{vehicle.driver}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${vehicleStatuses[vehicle.status].color} text-white`}>
                          {vehicleStatuses[vehicle.status].label}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-secondary-text">{vehicle.location}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          vehicle.predictiveStatus === 'healthy' ? 'bg-success-bg text-success' :
                          vehicle.predictiveStatus === 'service_soon' ? 'bg-warning-bg text-warning' :
                          'bg-critical-bg text-critical'
                        }`}>
                          {vehicle.predictiveStatus === 'healthy' ? 'Healthy' :
                           vehicle.predictiveStatus === 'service_soon' ? 'Service Soon' : 'Critical'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Vehicle Details Drawer */}
          {selectedVehicle && (
            <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-primary-text">Vehicle Details</h3>
                <button
                  onClick={() => setSelectedVehicle(null)}
                  className="text-muted-text hover:text-primary-text"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-secondary-text">Vehicle ID:</span>
                  <span className="text-primary-text font-medium">{selectedVehicle.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-text">Driver:</span>
                  <span className="text-primary-text font-medium">{selectedVehicle.driver}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-text">Current Speed:</span>
                  <span className="text-primary-text font-medium">{selectedVehicle.speed} km/h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-text">Cargo Weight:</span>
                  <span className="text-primary-text font-medium">{selectedVehicle.cargoWeight} kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-text">Trip Status:</span>
                  <span className="text-primary-text font-medium">{selectedVehicle.tripStatus}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary-text">Fuel Level:</span>
                  <span className="text-primary-text font-medium">{selectedVehicle.fuel}%</span>
                </div>
                {selectedVehicle.eta !== '-' && (
                  <div className="flex justify-between">
                    <span className="text-secondary-text">ETA:</span>
                    <span className="text-primary-text font-medium">{selectedVehicle.eta}</span>
                  </div>
                )}
                {selectedVehicle.origin !== '-' && (
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Route:</span>
                    <span className="text-primary-text font-medium">{selectedVehicle.origin} → {selectedVehicle.destination}</span>
                  </div>
                )}

                {/* Fuel Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-secondary-text">Fuel Level</span>
                    <span className="text-primary-text">{selectedVehicle.fuel}%</span>
                  </div>
                  <div className="w-full bg-row-hover rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        selectedVehicle.fuel > 50 ? 'bg-success' :
                        selectedVehicle.fuel > 25 ? 'bg-warning' : 'bg-critical'
                      }`}
                      style={{ width: `${selectedVehicle.fuel}%` }}
                    ></div>
                  </div>
                </div>

                {/* Maintenance Status */}
                <div className="flex items-center justify-between">
                  <span className="text-secondary-text">Maintenance:</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    selectedVehicle.maintenance === 'Good' ? 'bg-success-bg text-success' :
                    selectedVehicle.maintenance === 'Service Due' ? 'bg-warning-bg text-warning' :
                    'bg-critical-bg text-critical'
                  }`}>
                    {selectedVehicle.maintenance}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
