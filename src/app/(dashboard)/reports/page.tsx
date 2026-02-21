'use client';

import { useState } from 'react';
import { MapPin, Truck, Users, Wrench, AlertTriangle, Eye, Filter, Search, Download, FileText, Calendar, BarChart3, PieChart, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart as RechartsPieChart, Pie, Cell } from 'recharts';

const reportTypes = [
  {
    id: 'vehicle_utilization',
    title: 'Vehicle Utilization Report',
    description: 'Detailed analysis of vehicle usage, efficiency, and performance metrics',
    icon: Truck,
    lastGenerated: '2024-02-20',
    status: 'ready'
  },
  {
    id: 'fuel_efficiency',
    title: 'Fuel Efficiency Report',
    description: 'Comprehensive fuel consumption analysis and cost optimization insights',
    icon: TrendingUp,
    lastGenerated: '2024-02-21',
    status: 'ready'
  },
  {
    id: 'driver_performance',
    title: 'Driver Performance Report',
    description: 'Driver ratings, trip completion rates, and safety metrics',
    icon: Users,
    lastGenerated: '2024-02-19',
    status: 'ready'
  },
  {
    id: 'maintenance_cost',
    title: 'Maintenance Cost Analysis',
    description: 'Breakdown of maintenance expenses and predictive maintenance insights',
    icon: Wrench,
    lastGenerated: '2024-02-18',
    status: 'processing'
  },
  {
    id: 'revenue_profitability',
    title: 'Revenue & Profitability Report',
    description: 'Financial performance analysis with ROI calculations',
    icon: BarChart3,
    lastGenerated: '2024-02-17',
    status: 'ready'
  },
  {
    id: 'co2_emissions',
    title: 'CO2 Emissions Report',
    description: 'Environmental impact assessment and sustainability metrics',
    icon: PieChart,
    lastGenerated: '2024-02-16',
    status: 'ready'
  },
];

// Sample data for charts
const utilizationData = [
  { month: 'Jan', trucks: 85, vans: 78, overall: 82 },
  { month: 'Feb', trucks: 88, vans: 82, overall: 85 },
  { month: 'Mar', trucks: 92, vans: 85, overall: 89 },
  { month: 'Apr', trucks: 87, vans: 80, overall: 84 },
  { month: 'May', trucks: 90, vans: 88, overall: 89 },
  { month: 'Jun', trucks: 93, vans: 91, overall: 92 },
];

const fuelData = [
  { vehicle: 'Truck-001', efficiency: 8.5, cost: 45000 },
  { vehicle: 'Truck-002', efficiency: 9.2, cost: 42000 },
  { vehicle: 'Van-001', efficiency: 12.8, cost: 18500 },
  { vehicle: 'Van-002', efficiency: 13.1, cost: 16200 },
  { vehicle: 'Truck-003', efficiency: 8.9, cost: 48500 },
];

const driverData = [
  { driver: 'John Doe', rating: 4.8, trips: 45, safety: 98 },
  { driver: 'Jane Smith', rating: 4.6, trips: 38, safety: 96 },
  { driver: 'Mike Johnson', rating: 4.9, trips: 52, safety: 99 },
  { driver: 'Sarah Wilson', rating: 4.4, trips: 29, safety: 95 },
];

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [dateRange, setDateRange] = useState<string>('last_30_days');
  const [format, setFormat] = useState<string>('pdf');

  const handleGenerateReport = (reportId: string) => {
    // Simulate report generation
    setSelectedReport(reportId);
    setTimeout(() => {
      setSelectedReport(null);
      // In a real app, this would trigger a download
      alert(`${reportTypes.find(r => r.id === reportId)?.title} generated successfully!`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-slate-900">Reports & Analytics</h2>
          <div className="flex items-center space-x-4">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-corporate-blue"
            >
              <option value="last_7_days">Last 7 Days</option>
              <option value="last_30_days">Last 30 Days</option>
              <option value="last_3_months">Last 3 Months</option>
              <option value="last_year">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
            <select
              value={format}
              onChange={(e) => setFormat(e.target.value)}
              className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-corporate-blue"
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
            </select>
          </div>
        </div>

        {/* Report Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reportTypes.map((report) => (
            <div
              key={report.id}
              className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:border-corporate-blue transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-corporate-blue rounded-lg flex items-center justify-center">
                  <report.icon className="w-6 h-6 text-white" />
                </div>
                <span className={`px-2 py-1 text-xs rounded-full ${
                  report.status === 'ready' ? 'bg-accent-green/20 text-accent-green' :
                  'bg-warning/20 text-warning'
                }`}>
                  {report.status === 'ready' ? 'Ready' : 'Processing'}
                </span>
              </div>

              <h3 className="text-lg font-semibold text-slate-900 mb-2">{report.title}</h3>
              <p className="text-sm text-slate-600 mb-4">{report.description}</p>

              <div className="text-xs text-slate-500 mb-4">
                Last generated: {report.lastGenerated}
              </div>

              <button
                onClick={() => handleGenerateReport(report.id)}
                disabled={selectedReport === report.id}
                className={`w-full flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedReport === report.id
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                    : 'bg-corporate-blue text-white hover:bg-corporate-blue/90'
                }`}
              >
                {selectedReport === report.id ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-slate-500 mr-2"></div>
                    Generating...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Generate Report
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Insights */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Vehicle Utilization Chart */}
        <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Vehicle Utilization Trend</h3>
          <LineChart width={500} height={300} data={utilizationData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
            <Legend />
            <Line type="monotone" dataKey="trucks" stroke="#2b6cb0" strokeWidth={3} name="Trucks" />
            <Line type="monotone" dataKey="vans" stroke="#38a169" strokeWidth={3} name="Vans" />
            <Line type="monotone" dataKey="overall" stroke="#d69e2e" strokeWidth={3} strokeDasharray="5 5" name="Overall" />
          </LineChart>
        </div>

        {/* Fuel Efficiency Chart */}
        <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
          <h3 className="text-xl font-semibold text-slate-900 mb-6">Fuel Efficiency by Vehicle</h3>
          <BarChart width={500} height={300} data={fuelData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="vehicle" stroke="#64748b" fontSize={12} />
            <YAxis stroke="#64748b" fontSize={12} />
            <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '8px' }} />
            <Bar dataKey="efficiency" fill="#2b6cb0" name="km/L" />
          </BarChart>
        </div>
      </div>

      {/* Driver Performance Table */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-6">Driver Performance Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Driver</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Rating</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Trips Completed</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Safety Score</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {driverData.map((driver, index) => (
                <tr key={index} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 text-sm font-medium text-slate-900">{driver.driver}</td>
                  <td className="py-3 px-4 text-sm">
                    <div className="flex items-center">
                      <span className="text-yellow-500 mr-1">★</span>
                      <span className="font-medium">{driver.rating}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600">{driver.trips} trips</td>
                  <td className="py-3 px-4 text-sm">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      driver.safety >= 98 ? 'bg-accent-green/20 text-accent-green' :
                      driver.safety >= 95 ? 'bg-warning/20 text-warning' :
                      'bg-danger/20 text-danger'
                    }`}>
                      {driver.safety}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          driver.rating >= 4.8 ? 'bg-accent-green' :
                          driver.rating >= 4.5 ? 'bg-warning' :
                          'bg-danger'
                        }`}
                        style={{ width: `${(driver.rating / 5) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="bg-white rounded-xl shadow-enterprise border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-6">Scheduled Reports</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-corporate-blue rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-900">Weekly Fleet Summary</h4>
                <p className="text-xs text-slate-600">Generated every Monday at 9:00 AM</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 text-xs rounded-full bg-accent-green/20 text-accent-green">Active</span>
              <button className="text-slate-400 hover:text-slate-600">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-accent-green rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-900">Monthly Performance Report</h4>
                <p className="text-xs text-slate-600">Generated on the 1st of every month</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 text-xs rounded-full bg-accent-green/20 text-accent-green">Active</span>
              <button className="text-slate-400 hover:text-slate-600">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-warning rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-slate-900">Fuel Efficiency Analysis</h4>
                <p className="text-xs text-slate-600">Generated weekly on Fridays</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <span className="px-2 py-1 text-xs rounded-full bg-accent-green/20 text-accent-green">Active</span>
              <button className="text-slate-400 hover:text-slate-600">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
