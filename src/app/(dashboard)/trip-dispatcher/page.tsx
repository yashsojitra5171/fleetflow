'use client';

import { useState } from 'react';
import { Plus, Search, Truck, MapPin, User, Clock, Fuel, DollarSign } from 'lucide-react';

interface Trip {
  id: string;
  vehicle: string;
  driver: string;
  origin: string;
  destination: string;
  cargoWeight: number;
  estimatedFuel: number;
  status: 'planned' | 'dispatched' | 'in_progress' | 'completed';
  dispatchTime: string;
  estimatedArrival: string;
  actualArrival?: string;
  distance: number;
}

const trips: Trip[] = [
  {
    id: 'TRP-001',
    vehicle: 'Truck-001',
    driver: 'John Doe',
    origin: 'Mumbai Central',
    destination: 'Delhi NCR',
    cargoWeight: 2500,
    estimatedFuel: 25000,
    status: 'in_progress',
    dispatchTime: '2024-02-21 08:00',
    estimatedArrival: '2024-02-21 20:00',
    distance: 1420
  },
  {
    id: 'TRP-002',
    vehicle: 'Van-002',
    driver: 'Jane Smith',
    origin: 'Delhi Airport',
    destination: 'Noida Industrial Area',
    cargoWeight: 850,
    estimatedFuel: 4200,
    status: 'dispatched',
    dispatchTime: '2024-02-21 09:30',
    estimatedArrival: '2024-02-21 11:30',
    distance: 45
  },
  {
    id: 'TRP-003',
    vehicle: 'Truck-003',
    driver: 'Mike Johnson',
    origin: 'Bangalore Tech Park',
    destination: 'Chennai Port',
    cargoWeight: 1800,
    estimatedFuel: 18500,
    status: 'planned',
    dispatchTime: '2024-02-22 06:00',
    estimatedArrival: '2024-02-22 14:00',
    distance: 345
  },
];

const tripStatuses: Record<Trip['status'], { color: string; label: string }> = {
  planned: { color: 'bg-section-bg text-secondary-text', label: 'Planned' },
  dispatched: { color: 'bg-primary-blue-bg text-primary-blue', label: 'Dispatched' },
  in_progress: { color: 'bg-on-trip text-white', label: 'In Progress' },
  completed: { color: 'bg-success-bg text-success', label: 'Completed' },
};

export default function TripDispatcher() {
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showDispatchForm, setShowDispatchForm] = useState<boolean>(false);

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = trip.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trip.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trip.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trip.destination.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  const activeTrips = filteredTrips.filter(t => t.status === 'in_progress').length;
  const totalCargo = filteredTrips.reduce((sum, trip) => sum + trip.cargoWeight, 0);
  const totalFuelEstimate = filteredTrips.reduce((sum, trip) => sum + trip.estimatedFuel, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-primary-text">Trip Dispatcher</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-on-trip rounded-full"></div>
              <span className="text-sm text-secondary-text">{activeTrips} Active Trips</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-sm text-secondary-text">{totalCargo} kg Cargo</span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">Total Trips</div>
            <div className="text-lg font-bold text-primary-text">{filteredTrips.length}</div>
          </div>
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">Active Now</div>
            <div className="text-lg font-bold text-on-trip">{activeTrips}</div>
          </div>
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">Total Cargo</div>
            <div className="text-lg font-bold text-warning">{totalCargo.toLocaleString()} kg</div>
          </div>
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">Fuel Estimate</div>
            <div className="text-lg font-bold text-critical">₹{(totalFuelEstimate / 1000).toFixed(0)}K</div>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-text w-4 h-4" />
            <input
              type="text"
              placeholder="Search trips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text placeholder-muted-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
            />
          </div>
          <button
            onClick={() => setShowDispatchForm(!showDispatchForm)}
            className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue-hover transition-colors font-medium flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Dispatch New Trip
          </button>
        </div>
      </div>

      {/* Dispatch Form */}
      {showDispatchForm && (
        <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
          <h3 className="text-xl font-semibold text-primary-text mb-6">Dispatch New Trip</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Vehicle</label>
              <select className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue">
                <option>Select Vehicle</option>
                <option>Truck-001 (Available)</option>
                <option>Van-002 (Available)</option>
                <option>Truck-003 (Available)</option>
                <option>Van-004 (Available)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Driver</label>
              <select className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue">
                <option>Select Driver</option>
                <option>John Doe (Available)</option>
                <option>Jane Smith (Available)</option>
                <option>Mike Johnson (Available)</option>
                <option>Sarah Wilson (Available)</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Cargo Weight (kg)</label>
              <input
                type="number"
                placeholder="2500"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Origin</label>
              <input
                type="text"
                placeholder="Mumbai Central"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Destination</label>
              <input
                type="text"
                placeholder="Delhi NCR"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Estimated Fuel Cost (₹)</label>
              <input
                type="number"
                placeholder="25000"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-sm font-medium text-secondary-text mb-2">Special Instructions</label>
              <textarea
                placeholder="Any special handling instructions or notes..."
                rows={3}
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div className="flex items-end space-x-2 md:col-span-2 lg:col-span-3">
              <button
                type="submit"
                className="px-6 py-2 bg-success text-white rounded-lg hover:bg-success/90 transition-colors font-medium flex items-center"
              >
                <Truck className="w-4 h-4 mr-2" />
                Confirm & Dispatch Trip
              </button>
              <button
                type="button"
                onClick={() => setShowDispatchForm(false)}
                className="px-6 py-2 bg-disabled-bg text-disabled-text rounded-lg hover:bg-row-hover transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Trips Table */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <h3 className="text-xl font-semibold text-primary-text mb-6">Active Trips</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-color">
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Trip ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Vehicle</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Driver</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Route</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Cargo</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Fuel Est.</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">ETA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {filteredTrips.map((trip) => (
                <tr
                  key={trip.id}
                  onClick={() => setSelectedTrip(trip)}
                  className="hover:bg-row-hover cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium text-primary-text">{trip.id}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">{trip.vehicle}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">{trip.driver}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span className="truncate max-w-xs">{trip.origin} → {trip.destination}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm font-medium text-warning">{trip.cargoWeight.toLocaleString()} kg</td>
                  <td className="py-3 px-4 text-sm text-primary-blue">₹{(trip.estimatedFuel / 1000).toFixed(0)}K</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${tripStatuses[trip.status].color}`}>
                      {tripStatuses[trip.status].label}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-secondary-text">
                    {trip.status === 'in_progress' ? trip.estimatedArrival.split(' ')[1] :
                     trip.status === 'completed' && trip.actualArrival ? trip.actualArrival.split(' ')[1] :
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
          <div className="bg-card-bg rounded-xl shadow-card max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-primary-text">Trip Details - {selectedTrip.id}</h3>
                <button
                  onClick={() => setSelectedTrip(null)}
                  className="text-muted-text hover:text-primary-text"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Vehicle:</span>
                    <span className="text-primary-text font-medium">{selectedTrip.vehicle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Driver:</span>
                    <span className="text-primary-text font-medium">{selectedTrip.driver}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Cargo Weight:</span>
                    <span className="text-warning font-medium">{selectedTrip.cargoWeight.toLocaleString()} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Distance:</span>
                    <span className="text-primary-text font-medium">{selectedTrip.distance} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Dispatch Time:</span>
                    <span className="text-primary-text font-medium">{selectedTrip.dispatchTime}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Status:</span>
                    <span className={`px-2 py-1 text-xs rounded-full ${tripStatuses[selectedTrip.status].color}`}>
                      {tripStatuses[selectedTrip.status].label}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Origin:</span>
                    <span className="text-primary-text font-medium">{selectedTrip.origin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Destination:</span>
                    <span className="text-primary-text font-medium">{selectedTrip.destination}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Estimated Fuel:</span>
                    <span className="text-primary-blue font-medium">₹{selectedTrip.estimatedFuel.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">ETA:</span>
                    <span className="text-primary-text font-medium">{selectedTrip.estimatedArrival}</span>
                  </div>
                </div>
              </div>

              {/* Route Visualization */}
              <div className="bg-section-bg rounded-lg p-4">
                <h4 className="text-lg font-semibold text-primary-text mb-4">Route Information</h4>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-success rounded-full mb-1"></div>
                      <span className="text-xs text-secondary-text">Origin</span>
                    </div>
                    <div className="w-16 h-px bg-border-color"></div>
                    <Truck className={`w-6 h-6 ${selectedTrip.status === 'in_progress' ? 'text-on-trip' : 'text-primary-blue'}`} />
                    <div className="w-16 h-px bg-border-color"></div>
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full mb-1 ${selectedTrip.status === 'completed' ? 'bg-success' : 'bg-muted-text'}`}></div>
                      <span className="text-xs text-secondary-text">Destination</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-secondary-text">Distance</div>
                    <div className="text-lg font-bold text-primary-blue">{selectedTrip.distance} km</div>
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
