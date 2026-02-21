'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { Download, TrendingUp, TrendingDown, DollarSign, Fuel, Wrench, Leaf } from 'lucide-react';

const fuelEfficiencyData = [
  { month: 'Jan', efficiency: 12.5, cost: 45000, co2: 1250 },
  { month: 'Feb', efficiency: 13.2, cost: 42000, co2: 1180 },
  { month: 'Mar', efficiency: 11.8, cost: 48000, co2: 1350 },
  { month: 'Apr', efficiency: 14.1, cost: 39000, co2: 1050 },
  { month: 'May', efficiency: 13.8, cost: 41000, co2: 1120 },
  { month: 'Jun', efficiency: 15.2, cost: 37000, co2: 980 },
];

const costBreakdownData = [
  { name: 'Fuel', value: 45, color: '#2563EB' },
  { name: 'Maintenance', value: 25, color: '#D97706' },
  { name: 'Insurance', value: 15, color: '#16A34A' },
  { name: 'Labor', value: 10, color: '#DC2626' },
  { name: 'Other', value: 5, color: '#6B7280' },
];

const roiData = [
  { vehicle: 'Truck-001', roi: 20 },
  { vehicle: 'Van-002', roi: 18.75 },
  { vehicle: 'Truck-003', roi: 20 },
  { vehicle: 'Van-004', roi: 17.33 },
];

const co2Data = [
  { month: 'Jan', emissions: 1250, target: 1100 },
  { month: 'Feb', emissions: 1180, target: 1100 },
  { month: 'Mar', emissions: 1350, target: 1100 },
  { month: 'Apr', emissions: 1050, target: 1100 },
  { month: 'May', emissions: 1120, target: 1100 },
  { month: 'Jun', emissions: 980, target: 1100 },
];

const kpis = [
  { label: 'Total Fuel Costs', value: '₹2.4L', change: -8.5, icon: Fuel, color: 'text-primary-blue' },
  { label: 'Fleet ROI', value: '+12.5%', change: 3.2, icon: TrendingUp, color: 'text-success' },
  { label: 'Maintenance Savings', value: '₹85K', change: 12.1, icon: Wrench, color: 'text-warning' },
  { label: 'CO₂ Reduction', value: '18%', change: 5.7, icon: Leaf, color: 'text-success' },
];

export default function Analytics() {
  const [exportFormat, setExportFormat] = useState('csv');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold text-primary-text">Advanced Analytics</h2>
          <div className="flex items-center space-x-4">
            <select
              value={exportFormat}
              onChange={(e) => setExportFormat(e.target.value)}
              className="px-3 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue"
            >
              <option value="csv">CSV</option>
              <option value="pdf">PDF</option>
              <option value="xlsx">Excel</option>
            </select>
            <button className="flex items-center px-4 py-2 bg-primary-blue text-white rounded-lg hover:bg-primary-blue-hover transition-colors font-semibold">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <div key={kpi.label} className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6 hover:shadow-card transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <kpi.icon className={`w-8 h-8 ${kpi.color}`} />
              <div className={`flex items-center ${kpi.change > 0 ? 'text-success' : 'text-critical'}`}>
                {kpi.change > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span className="text-sm ml-1">{Math.abs(kpi.change)}%</span>
              </div>
            </div>
            <div className="text-3xl font-bold text-primary-text mb-1">{kpi.value}</div>
            <div className="text-sm text-secondary-text">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* ROI Formula Display */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <h3 className="text-xl font-semibold text-primary-text mb-4">Fleet ROI Calculation</h3>
        <div className="bg-section-bg rounded-lg p-6">
          <div className="text-center mb-4">
            <div className="text-2xl font-bold text-primary-text mb-2">ROI Formula</div>
            <div className="text-lg text-secondary-text font-mono">
              ROI = (Revenue - (Maintenance + Fuel)) / Acquisition Cost × 100
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-card-bg rounded-lg p-4 shadow-soft">
              <div className="text-sm text-secondary-text">Revenue</div>
              <div className="text-lg font-bold text-success">₹7.2L</div>
            </div>
            <div className="bg-card-bg rounded-lg p-4 shadow-soft">
              <div className="text-sm text-secondary-text">Maintenance + Fuel</div>
              <div className="text-lg font-bold text-critical">₹2.8L</div>
            </div>
            <div className="bg-card-bg rounded-lg p-4 shadow-soft">
              <div className="text-sm text-secondary-text">Net Profit</div>
              <div className="text-lg font-bold text-success">₹4.4L</div>
            </div>
            <div className="bg-card-bg rounded-lg p-4 shadow-soft">
              <div className="text-sm text-secondary-text">Acquisition Cost</div>
              <div className="text-lg font-bold text-primary-text">₹35L</div>
            </div>
          </div>
          <div className="text-center mt-4">
            <div className="text-xl font-bold text-primary-blue">Average Fleet ROI: 12.5%</div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Fuel Efficiency Trend */}
        <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
          <h3 className="text-xl font-semibold text-primary-text mb-6">Fuel Efficiency Trend</h3>
          <AreaChart width={500} height={300} data={fuelEfficiencyData}>
            <defs>
              <linearGradient id="colorEfficiency" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip
              contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
              formatter={(value) => [`${value} km/L`, 'Efficiency']}
            />
            <Area type="monotone" dataKey="efficiency" stroke="#2563EB" fillOpacity={1} fill="url(#colorEfficiency)" />
          </AreaChart>
        </div>

        {/* Cost Breakdown */}
        <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
          <h3 className="text-xl font-semibold text-primary-text mb-6">Expense Breakdown</h3>
          <PieChart width={500} height={300}>
            <Pie
              data={costBreakdownData}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ name, percent }) => percent ? `${name} ${(percent * 100).toFixed(0)}%` : name}
            >
              {costBreakdownData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* ROI Analysis */}
        <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
          <h3 className="text-xl font-semibold text-primary-text mb-6">Vehicle ROI Analysis</h3>
          <BarChart width={500} height={300} data={roiData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="vehicle" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px' }} />
            <Bar dataKey="roi" fill="#16A34A" />
          </BarChart>
          <div className="mt-4 text-center">
            <p className="text-sm text-secondary-text">Average ROI: <span className="text-success font-semibold">19.5%</span></p>
          </div>
        </div>

        {/* CO2 Emissions */}
        <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
          <h3 className="text-xl font-semibold text-primary-text mb-6">CO₂ Emission Tracking</h3>
          <LineChart width={500} height={300} data={co2Data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
            <YAxis stroke="#6B7280" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px' }} />
            <Line type="monotone" dataKey="emissions" stroke="#DC2626" strokeWidth={3} name="Actual" />
            <Line type="monotone" dataKey="target" stroke="#16A34A" strokeWidth={2} strokeDasharray="5 5" name="Target" />
          </LineChart>
          <div className="mt-4 flex justify-center space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-critical rounded-full mr-2"></div>
              <span className="text-secondary-text">Actual Emissions</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-0.5 bg-success mr-2"></div>
              <span className="text-secondary-text">Target</span>
            </div>
          </div>
        </div>
      </div>

      {/* Financial Summary Table */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <h3 className="text-xl font-semibold text-primary-text mb-6">Monthly Financial Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border-color">
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Month</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Revenue</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Fuel Cost</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Maintenance</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">Net Profit</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-secondary-text">CO₂ Emissions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-color">
              {fuelEfficiencyData.map((item, index) => (
                <tr key={index} className="hover:bg-row-hover transition-colors">
                  <td className="py-3 px-4 text-sm text-primary-text font-medium">{item.month}</td>
                  <td className="py-3 px-4 text-sm text-success">₹7.2L</td>
                  <td className="py-3 px-4 text-sm text-primary-blue">₹{item.cost.toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-warning">₹{(item.cost * 0.15).toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-success">₹{(720000 - item.cost - (item.cost * 0.15)).toLocaleString()}</td>
                  <td className="py-3 px-4 text-sm text-secondary-text">{item.co2} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
