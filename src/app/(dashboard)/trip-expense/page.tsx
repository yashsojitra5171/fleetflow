'use client';

import { useState } from 'react';
import { Plus, Search, Filter, Download, Calendar, DollarSign, Fuel, Wrench } from 'lucide-react';

interface TripExpense {
  id: string;
  tripId: string;
  driver: string;
  vehicle: string;
  date: string;
  distance: number;
  fuelCost: number;
  maintenanceCost: number;
  tollCost: number;
  miscCost: number;
  totalCost: number;
  status: 'pending' | 'approved' | 'rejected';
  category: string;
}

const tripExpenses: TripExpense[] = [
  {
    id: 'EXP-001',
    tripId: 'TRP-001',
    driver: 'John Doe',
    vehicle: 'Truck-001',
    date: '2024-02-20',
    distance: 1000,
    fuelCost: 25000,
    maintenanceCost: 3000,
    tollCost: 1200,
    miscCost: 800,
    totalCost: 30000,
    status: 'approved',
    category: 'Long Distance'
  },
  {
    id: 'EXP-002',
    tripId: 'TRP-002',
    driver: 'Jane Smith',
    vehicle: 'Van-002',
    date: '2024-02-21',
    distance: 450,
    fuelCost: 11250,
    maintenanceCost: 1500,
    tollCost: 600,
    miscCost: 400,
    totalCost: 14350,
    status: 'pending',
    category: 'City Delivery'
  },
  {
    id: 'EXP-003',
    tripId: 'TRP-003',
    driver: 'Mike Johnson',
    vehicle: 'Truck-003',
    date: '2024-02-19',
    distance: 800,
    fuelCost: 20000,
    maintenanceCost: 2500,
    tollCost: 900,
    miscCost: 600,
    totalCost: 24000,
    status: 'approved',
    category: 'Interstate'
  },
  {
    id: 'EXP-004',
    tripId: 'TRP-004',
    driver: 'Sarah Wilson',
    vehicle: 'Van-004',
    date: '2024-02-18',
    distance: 300,
    fuelCost: 7500,
    maintenanceCost: 800,
    tollCost: 300,
    miscCost: 200,
    totalCost: 8800,
    status: 'rejected',
    category: 'Local Delivery'
  },
];

const expenseStatuses: Record<TripExpense['status'], { color: string; label: string }> = {
  pending: { color: 'bg-warning-bg text-warning', label: 'Pending' },
  approved: { color: 'bg-success-bg text-success', label: 'Approved' },
  rejected: { color: 'bg-critical-bg text-critical', label: 'Rejected' },
};

export default function TripExpense() {
  const [selectedExpense, setSelectedExpense] = useState<TripExpense | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  const filteredExpenses = tripExpenses.filter(expense => {
    const matchesSearch = expense.tripId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expense.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expense.vehicle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || expense.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.totalCost, 0);
  const approvedCount = filteredExpenses.filter(e => e.status === 'approved').length;
  const pendingCount = filteredExpenses.filter(e => e.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-primary-text">Trip Expense Management</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-sm text-secondary-text">{approvedCount} Approved</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-sm text-secondary-text">{pendingCount} Pending</span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">Total Expenses</div>
            <div className="text-lg font-bold text-critical">₹{(totalExpenses / 1000).toFixed(0)}K</div>
          </div>
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">This Month</div>
            <div className="text-lg font-bold text-primary-blue">₹145K</div>
          </div>
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">Avg per Trip</div>
            <div className="text-lg font-bold text-warning">₹19.3K</div>
          </div>
          <div className="bg-section-bg rounded-lg p-4">
            <div className="text-sm text-secondary-text">Pending Approval</div>
            <div className="text-lg font-bold text-secondary-text">{pendingCount}</div>
          </div>
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-text w-4 h-4" />
            <input
              type="text"
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text placeholder-muted-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue-hover transition-colors font-medium flex items-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Expense
          </button>
          <button className="px-4 py-2 bg-section-bg border border-border-color text-primary-text rounded-lg hover:bg-row-hover transition-colors font-medium flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Add Expense Form */}
      {showAddForm && (
        <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
          <h3 className="text-xl font-semibold text-primary-text mb-6">Add New Trip Expense</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Trip ID</label>
              <input
                type="text"
                placeholder="TRP-001"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Driver</label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Vehicle</label>
              <input
                type="text"
                placeholder="Truck-001"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Distance (km)</label>
              <input
                type="number"
                placeholder="1000"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Fuel Cost (₹)</label>
              <input
                type="number"
                placeholder="25000"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Maintenance Cost (₹)</label>
              <input
                type="number"
                placeholder="3000"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Toll Cost (₹)</label>
              <input
                type="number"
                placeholder="1200"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Miscellaneous (₹)</label>
              <input
                type="number"
                placeholder="800"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-secondary-text mb-2">Date</label>
              <input
                type="date"
                className="w-full px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
              />
            </div>
            <div className="flex items-end space-x-2">
              <button
                type="submit"
                className="px-6 py-2 bg-success text-white rounded-lg hover:bg-success/90 transition-colors font-medium"
              >
                Create Expense
              </button>
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-6 py-2 bg-disabled-bg text-disabled-text rounded-lg hover:bg-row-hover transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Expenses Table */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <h3 className="text-xl font-semibold text-primary-text mb-6">Trip Expenses</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-color">
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Trip ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Driver</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Vehicle</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Distance</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Fuel Cost</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Maintenance</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Tolls</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Misc</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Total</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {filteredExpenses.map((expense) => (
                <tr
                  key={expense.id}
                  onClick={() => setSelectedExpense(expense)}
                  className="hover:bg-row-hover cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium text-primary-text">{expense.tripId}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">{expense.driver}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">{expense.vehicle}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">{expense.distance} km</td>
                  <td className="py-3 px-4 text-sm text-primary-blue">₹{expense.fuelCost.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-warning">₹{expense.maintenanceCost.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">₹{expense.tollCost.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">₹{expense.miscCost.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm font-bold text-critical">₹{expense.totalCost.toLocaleString()}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${expenseStatuses[expense.status].color}`}>
                      {expenseStatuses[expense.status].label}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-secondary-text">{expense.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expense Details Modal */}
      {selectedExpense && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-card-bg rounded-xl shadow-card max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-primary-text">Expense Details - {selectedExpense.id}</h3>
                <button
                  onClick={() => setSelectedExpense(null)}
                  className="text-muted-text hover:text-primary-text"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Trip ID:</span>
                    <span className="text-primary-text font-medium">{selectedExpense.tripId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Driver:</span>
                    <span className="text-primary-text font-medium">{selectedExpense.driver}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Vehicle:</span>
                    <span className="text-primary-text font-medium">{selectedExpense.vehicle}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Distance:</span>
                    <span className="text-primary-text font-medium">{selectedExpense.distance} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Date:</span>
                    <span className="text-primary-text font-medium">{selectedExpense.date}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Fuel Cost:</span>
                    <span className="text-primary-blue font-medium">₹{selectedExpense.fuelCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Maintenance:</span>
                    <span className="text-warning font-medium">₹{selectedExpense.maintenanceCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Tolls:</span>
                    <span className="text-secondary-text font-medium">₹{selectedExpense.tollCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary-text">Miscellaneous:</span>
                    <span className="text-secondary-text font-medium">₹{selectedExpense.miscCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-t border-border-color pt-2">
                    <span className="text-primary-text font-semibold">Total Cost:</span>
                    <span className="text-critical font-bold text-lg">₹{selectedExpense.totalCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="bg-section-bg rounded-lg p-4">
                <h4 className="text-lg font-semibold text-primary-text mb-4">Cost Breakdown</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <Fuel className="w-4 h-4 text-primary-blue mr-2" />
                      <span className="text-secondary-text">Fuel</span>
                    </div>
                    <div className="w-full max-w-xs mx-4">
                      <div className="w-full bg-row-hover rounded-full h-2">
                        <div
                          className="bg-primary-blue h-2 rounded-full"
                          style={{ width: `${(selectedExpense.fuelCost / selectedExpense.totalCost) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-primary-text font-medium">{((selectedExpense.fuelCost / selectedExpense.totalCost) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <Wrench className="w-4 h-4 text-warning mr-2" />
                      <span className="text-secondary-text">Maintenance</span>
                    </div>
                    <div className="w-full max-w-xs mx-4">
                      <div className="w-full bg-row-hover rounded-full h-2">
                        <div
                          className="bg-warning h-2 rounded-full"
                          style={{ width: `${(selectedExpense.maintenanceCost / selectedExpense.totalCost) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-primary-text font-medium">{((selectedExpense.maintenanceCost / selectedExpense.totalCost) * 100).toFixed(1)}%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <DollarSign className="w-4 h-4 text-secondary-text mr-2" />
                      <span className="text-secondary-text">Tolls & Misc</span>
                    </div>
                    <div className="w-full max-w-xs mx-4">
                      <div className="w-full bg-row-hover rounded-full h-2">
                        <div
                          className="bg-secondary-text h-2 rounded-full"
                          style={{ width: `${((selectedExpense.tollCost + selectedExpense.miscCost) / selectedExpense.totalCost) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-primary-text font-medium">{(((selectedExpense.tollCost + selectedExpense.miscCost) / selectedExpense.totalCost) * 100).toFixed(1)}%</span>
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
