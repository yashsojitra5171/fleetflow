'use client';

import { useState } from 'react';
import { MapPin, Truck, Users, Wrench, AlertTriangle, Eye, Filter, Search, Clock, Fuel, Weight, Calendar, DollarSign } from 'lucide-react';

interface Trip {
  id: string;
  vehicle: string;
  driver: string;
  origin: string;
  destination: string;
  status: 'planned' | 'in_progress' | 'completed' | 'cancelled';
  startTime: string;
  estimatedArrival: string;
  actualArrival?: string;
  distance: number;
  cargoWeight: number;
  revenue: number;
  fuelUsed: number;
}

const trips: Trip[] = [
  {
    id: 'TRP-001',
    vehicle: 'Truck-001',
    driver: 'John Doe',
    origin: 'Mumbai',
    destination: 'Delhi',
    status: 'completed',
    startTime: '2024-02-20 08:00',
    estimatedArrival: '2024-02-20 20:00',
    actualArrival: '2024-02-20 19:45',
    distance: 1420,
    cargoWeight: 2500,
    revenue: 85000,
    fuelUsed: 280
  },
  {
    id: 'TRP-002',
    vehicle: 'Van-002',
    driver: 'Jane Smith',
    origin: 'Delhi',
    destination: 'Noida',
    status: 'in_progress',
    startTime: '2024-02-21 06:00',
    estimatedArrival: '2024-02-21 08:30',
    distance: 45,
    cargoWeight: 850,
    revenue: 12500,
    fuelUsed: 15
  },
  {
    id: 'TRP-003',
    vehicle: 'Truck-003',
    driver: 'Mike Johnson',
    origin: 'Bangalore',
    destination: 'Chennai',
    status: 'planned',
    startTime: '2024-02-22 09:00',
    estimatedArrival: '2024-02-22 13:30',
    distance: 345,
    cargoWeight: 1800,
    revenue: 45000,
    fuelUsed: 0
  },
  {
    id: 'TRP-004',
    vehicle: 'Van-004',
    driver: 'Sarah Wilson',
    origin: 'Pune',
    destination: 'Mumbai',
    status: 'completed',
    startTime: '2024-02-19 14:00',
    estimatedArrival: '2024-02-19 16:30',
    actualArrival: '2024-02-19 16:15',
    distance: 150,
    cargoWeight: 450,
    revenue: 18500,
    fuelUsed: 12
  },
];

const tripStatuses: Record<Trip['status'], { color: string; label: string }> = {
  planned: { color: 'bg-slate-500', label: 'Planned' },
  in_progress: { color: 'bg-corporate-blue', label: 'In Progress' },
  completed: { color: 'bg-accent-green', label: 'Completed' },
  cancelled: { color: 'bg-danger', label: 'Cancelled' },
};

export default function Trips() {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredTrips = trips.filter(trip => {
    const matchesStatus = filter === 'all' || trip.status === filter;
    const matchesSearch = trip.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trip.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trip.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trip.destination.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const totalRevenue = filteredTrips.reduce((sum, trip) => sum + trip.revenue, 0);
  const totalDistance = filteredTrips.reduce((sum, trip) => sum + trip.distance, 0);
  const totalFuelUsed = filteredTrips.reduce((sum, trip) => sum + trip.fuelUsed, 0);
  const avgFuelEfficiency = totalDistance > 0 ? (totalDistance / totalFuelUsed).toFixed(1) : '0';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-slate-900">Trip Management</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent-green rounded-full"></div>
              <span className="text-sm text-slate-600">{filteredTrips.filter(t => t.status === 'completed').length} Completed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-corporate-blue rounded-full"></div>
              <span className="text-sm text-slate-600">{filteredTrips.filter(t => t.status === 'in_progress').length} In Progress</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-sm text-slate-600">{filteredTrips.filter(t => t.status === 'planned').length} Planned</span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Total Revenue</div>
            <div className="text-lg font-bold text-accent-green">₹{totalRevenue.toLocaleString()}</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Total Distance</div>
            <div className="text-lg font-bold text-corporate-blue">{totalDistance.toLocaleString()} km</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Fuel Efficiency</div>
            <div className="text-lg font-bold text-warning">{avgFuelEfficiency} km/L</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Active Trips</div>
            <div className="text-lg font-bold text-slate-900">{filteredTrips.filter(t => t.status === 'in_progress').length}</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search trips..."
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
            <option value="planned">Planned</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Trip List */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-6">Trip Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Trip ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Route</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Driver</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Vehicle</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Revenue</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Distance</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">ETA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredTrips.map((trip) => (
                <tr
                  key={trip.id}
                  onClick={() => setSelectedTrip(trip)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium text-slate-900">{trip.id}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{trip.origin} → {trip.destination}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{trip.driver}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{trip.vehicle}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${tripStatuses[trip.status].color} text-white`}>
                      {tripStatuses[trip.status].label}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-accent-green font-medium">₹{trip.revenue.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{trip.distance} km</td>
                  <td className="py-3 px-4 text-sm text-slate-600">
                    {trip.status === 'in_progress' ? trip.estimatedArrival.split(' ')[1] :
                     trip.status === 'completed' ? (trip.actualArrival?.split(' ')[1] || 'N/A') :
                     trip.estimatedArrival.split(' ')[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Trip Details Modal */}
      {selectedTrip && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-enterprise max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900">Trip Details - {selectedTrip.id}</h3>
                <button
                  onClick={() => setSelectedTrip(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Vehicle:</span>
                    <span className="text-slate-900 font-medium">{selectedTrip.vehicle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Driver:</span>
                    <span className="text-slate-900 font-medium">{selectedTrip.driver}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Route:</span>
                    <span className="text-slate-900 font-medium">{selectedTrip.origin} → {selectedTrip.destination}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Distance:</span>
                    <span className="text-slate-900 font-medium">{selectedTrip.distance} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Cargo Weight:</span>
                    <span className="text-slate-900 font-medium">{selectedTrip.cargoWeight} kg</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Status:</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${tripStatuses[selectedTrip.status].color} text-white`}>
                      {tripStatuses[selectedTrip.status].label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Start Time:</span>
                    <span className="text-slate-900 font-medium">{selectedTrip.startTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Estimated Arrival:</span>
                    <span className="text-slate-900 font-medium">{selectedTrip.estimatedArrival}</span>
                  </div>
                  {selectedTrip.actualArrival && (
                    <div className="flex justify-between">
                      <span className="text-slate-600">Actual Arrival:</span>
                      <span className="text-slate-900 font-medium">{selectedTrip.actualArrival}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-slate-600">Revenue:</span>
                    <span className="text-accent-green font-bold">₹{selectedTrip.revenue.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Fuel Efficiency */}
              <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <div className="text-sm text-slate-600">Fuel Used</div>
                    <div className="text-lg font-bold text-slate-900">{selectedTrip.fuelUsed} L</div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600">Fuel Efficiency</div>
                    <div className="text-lg font-bold text-corporate-blue">
                      {selectedTrip.fuelUsed > 0 ? (selectedTrip.distance / selectedTrip.fuelUsed).toFixed(1) : '0'} km/L
                    </div>
                  </div>
                  <div>
                    <div className="text-sm text-slate-600">Fuel Cost</div>
                    <div className="text-lg font-bold text-danger">₹{(selectedTrip.fuelUsed * 95).toLocaleString()}</div>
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
