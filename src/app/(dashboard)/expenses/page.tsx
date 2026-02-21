'use client';

import { useState } from 'react';
import { MapPin, Truck, Users, Wrench, AlertTriangle, Eye, Filter, Search, DollarSign, Calendar, Fuel, Receipt, CreditCard } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';

interface Expense {
  id: string;
  type: 'fuel' | 'maintenance' | 'insurance' | 'salary' | 'toll' | 'other';
  amount: number;
  description: string;
  vehicle?: string;
  driver?: string;
  date: string;
  category: string;
  paymentMethod: 'cash' | 'card' | 'bank_transfer' | 'digital_wallet';
  receipt?: string;
  approved: boolean;
}

const expenses: Expense[] = [
  {
    id: 'EXP-001',
    type: 'fuel',
    amount: 4500,
    description: 'Diesel fuel for Truck-001',
    vehicle: 'Truck-001',
    driver: 'John Doe',
    date: '2024-02-21',
    category: 'Fuel',
    paymentMethod: 'card',
    approved: true
  },
  {
    id: 'EXP-002',
    type: 'maintenance',
    amount: 12500,
    description: 'Engine oil change and filter replacement',
    vehicle: 'Van-002',
    date: '2024-02-20',
    category: 'Maintenance',
    paymentMethod: 'bank_transfer',
    approved: true
  },
  {
    id: 'EXP-003',
    type: 'insurance',
    amount: 85000,
    description: 'Annual vehicle insurance premium',
    vehicle: 'Truck-003',
    date: '2024-02-15',
    category: 'Insurance',
    paymentMethod: 'bank_transfer',
    approved: true
  },
  {
    id: 'EXP-004',
    type: 'salary',
    amount: 35000,
    description: 'Monthly salary payment',
    driver: 'Jane Smith',
    date: '2024-02-01',
    category: 'Salary',
    paymentMethod: 'bank_transfer',
    approved: true
  },
  {
    id: 'EXP-005',
    type: 'toll',
    amount: 250,
    description: 'Highway toll charges',
    vehicle: 'Van-004',
    driver: 'Sarah Wilson',
    date: '2024-02-19',
    category: 'Tolls',
    paymentMethod: 'cash',
    approved: true
  },
  {
    id: 'EXP-006',
    type: 'fuel',
    amount: 3200,
    description: 'Petrol for Van-002',
    vehicle: 'Van-002',
    driver: 'Jane Smith',
    date: '2024-02-18',
    category: 'Fuel',
    paymentMethod: 'digital_wallet',
    approved: false
  },
];

const expenseTypes: Record<Expense['type'], { color: string; icon: any; label: string }> = {
  fuel: { color: 'bg-corporate-blue', icon: Fuel, label: 'Fuel' },
  maintenance: { color: 'bg-warning', icon: Wrench, label: 'Maintenance' },
  insurance: { color: 'bg-accent-green', icon: Receipt, label: 'Insurance' },
  salary: { color: 'bg-purple-500', icon: Users, label: 'Salary' },
  toll: { color: 'bg-orange-500', icon: MapPin, label: 'Tolls' },
  other: { color: 'bg-slate-500', icon: DollarSign, label: 'Other' },
};

const paymentMethods: Record<Expense['paymentMethod'], { label: string }> = {
  cash: { label: 'Cash' },
  card: { label: 'Card' },
  bank_transfer: { label: 'Bank Transfer' },
  digital_wallet: { label: 'Digital Wallet' },
};

export default function Expenses() {
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('all');

  const filteredExpenses = expenses.filter(expense => {
    const matchesType = filter === 'all' || expense.type === filter;
    const matchesSearch = expense.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         expense.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         (expense.vehicle && expense.vehicle.toLowerCase().includes(searchQuery.toLowerCase())) ||
                         (expense.driver && expense.driver.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesDate = dateFilter === 'all' ||
                       (dateFilter === 'this_month' && new Date(expense.date).getMonth() === new Date().getMonth()) ||
                       (dateFilter === 'last_month' && new Date(expense.date).getMonth() === new Date().getMonth() - 1);

    return matchesType && matchesSearch && matchesDate;
  });

  const totalExpenses = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const approvedExpenses = filteredExpenses.filter(e => e.approved).reduce((sum, e) => sum + e.amount, 0);
  const pendingExpenses = filteredExpenses.filter(e => !e.approved).reduce((sum, e) => sum + e.amount, 0);

  // Chart data
  const monthlyData = [
    { month: 'Jan', amount: 145000 },
    { month: 'Feb', amount: 168000 },
    { month: 'Mar', amount: 152000 },
    { month: 'Apr', amount: 175000 },
    { month: 'May', amount: 189000 },
    { month: 'Jun', amount: 165000 },
  ];

  const categoryData = [
    { name: 'Fuel', value: 45, color: '#2b6cb0' },
    { name: 'Maintenance', value: 25, color: '#d69e2e' },
    { name: 'Insurance', value: 15, color: '#38a169' },
    { name: 'Salary', value: 10, color: '#805ad5' },
    { name: 'Other', value: 5, color: '#64748b' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-slate-900">Expense Management</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent-green rounded-full"></div>
              <span className="text-sm text-slate-600">₹{(approvedExpenses / 1000).toFixed(0)}K Approved</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-sm text-slate-600">₹{(pendingExpenses / 1000).toFixed(0)}K Pending</span>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Total Expenses</div>
            <div className="text-lg font-bold text-danger">₹{(totalExpenses / 1000).toFixed(0)}K</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Approved</div>
            <div className="text-lg font-bold text-accent-green">₹{(approvedExpenses / 1000).toFixed(0)}K</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">Pending Approval</div>
            <div className="text-lg font-bold text-warning">₹{(pendingExpenses / 1000).toFixed(0)}K</div>
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="text-sm text-slate-600">This Month</div>
            <div className="text-lg font-bold text-corporate-blue">₹165K</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search expenses..."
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
            <option value="all">All Types</option>
            <option value="fuel">Fuel</option>
            <option value="maintenance">Maintenance</option>
            <option value="insurance">Insurance</option>
            <option value="salary">Salary</option>
            <option value="toll">Tolls</option>
            <option value="other">Other</option>
          </select>
          <select
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-corporate-blue"
          >
            <option value="all">All Dates</option>
            <option value="this_month">This Month</option>
            <option value="last_month">Last Month</option>
          </select>
        </div>
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Monthly Expenses Chart */}
        <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Monthly Expense Trend</h3>
          <BarChart width={500} height={300} data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px' }}
              formatter={(value) => [`₹${value.toLocaleString()}`, 'Expenses']}
            />
            <Bar dataKey="amount" fill="#e53e3e" />
          </BarChart>
        </div>

        {/* Expense Categories */}
        <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Expense Categories</h3>
          <PieChart width={500} height={300}>
            <Pie
              data={categoryData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, percent }) => percent ? `${name} ${(percent * 100).toFixed(0)}%` : name}
            >
              {categoryData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>

      {/* Expenses Table */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-6">Recent Expenses</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Expense ID</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Description</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Type</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Amount</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Vehicle/Driver</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredExpenses.map((expense) => (
                <tr
                  key={expense.id}
                  onClick={() => setSelectedExpense(expense)}
                  className="hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium text-slate-900">{expense.id}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">{expense.description}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${expenseTypes[expense.type].color} text-white`}>
                      {expenseTypes[expense.type].label}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm font-bold text-danger">₹{expense.amount.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-slate-600">
                    {expense.vehicle || expense.driver || 'N/A'}
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600">{expense.date}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      expense.approved ? 'bg-accent-green/20 text-accent-green' : 'bg-warning/20 text-warning'
                    }`}>
                      {expense.approved ? 'Approved' : 'Pending'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Expense Details Modal */}
      {selectedExpense && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-enterprise max-w-lg w-full mx-4">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-slate-900">Expense Details</h3>
                <button
                  onClick={() => setSelectedExpense(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-slate-600">Expense ID:</span>
                  <span className="text-slate-900 font-medium">{selectedExpense.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Type:</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${expenseTypes[selectedExpense.type].color} text-white`}>
                    {expenseTypes[selectedExpense.type].label}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Amount:</span>
                  <span className="text-danger font-bold text-lg">₹{selectedExpense.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Description:</span>
                  <span className="text-slate-900 font-medium">{selectedExpense.description}</span>
                </div>
                {selectedExpense.vehicle && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Vehicle:</span>
                    <span className="text-slate-900 font-medium">{selectedExpense.vehicle}</span>
                  </div>
                )}
                {selectedExpense.driver && (
                  <div className="flex justify-between">
                    <span className="text-slate-600">Driver:</span>
                    <span className="text-slate-900 font-medium">{selectedExpense.driver}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-slate-600">Date:</span>
                  <span className="text-slate-900 font-medium">{selectedExpense.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Payment Method:</span>
                  <span className="text-slate-900 font-medium">{paymentMethods[selectedExpense.paymentMethod].label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Status:</span>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    selectedExpense.approved ? 'bg-accent-green/20 text-accent-green' : 'bg-warning/20 text-warning'
                  }`}>
                    {selectedExpense.approved ? 'Approved' : 'Pending Approval'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
