'use client';

import { useState } from 'react';
import { Search, Filter, Eye, Truck, Wrench, AlertTriangle, TrendingUp, Activity, Zap, Bell, Plus, Download, MapPin } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

const kpis = [
  { label: 'Active Fleet', value: 245, icon: Truck, change: '+3%', changeType: 'positive' },
  { label: 'Vehicles in Maintenance', value: 5, icon: Wrench, change: '2 urgent', changeType: 'warning' },
  { label: 'Utilization Rate', value: 87, icon: Activity, change: '+5%', changeType: 'positive', isCircular: true },
  { label: 'Pending Trips', value: 15, icon: Truck, change: '+2', changeType: 'neutral' },
];

const recentTrips = [
  { id: 'TRP-001', vehicle: 'Truck-001', driver: 'John Doe', from: 'Mumbai', to: 'Pune', status: 'completed', eta: 'Arrived' },
  { id: 'TRP-002', vehicle: 'Van-002', driver: 'Jane Smith', from: 'Delhi', to: 'Noida', status: 'in_progress', eta: '2h 30m' },
  { id: 'TRP-003', vehicle: 'Truck-003', driver: 'Mike Johnson', from: 'Bangalore', to: 'Chennai', status: 'pending', eta: '6h 45m' },
];

const maintenanceAlerts = [
  { vehicle: 'Truck-001', issue: 'Oil Change Due', priority: 'medium', days: 3, location: 'Garage A' },
  { vehicle: 'Van-002', issue: 'Tire Replacement', priority: 'high', days: 1, location: 'Service Center' },
  { vehicle: 'Truck-003', issue: 'Brake Inspection', priority: 'low', days: 7, location: 'Garage B' },
];

const notifications = [
  { id: 1, type: 'maintenance', message: 'Vehicle TRK-005 entered maintenance mode', time: '2 min ago', read: false },
  { id: 2, type: 'license', message: 'Driver license expiring in 7 days', time: '15 min ago', read: false },
  { id: 3, type: 'trip', message: 'Trip TRP-012 completed successfully', time: '1 hour ago', read: true },
];

const fuelData = [
  { month: 'Jan', cost: 240000 },
  { month: 'Feb', cost: 230000 },
  { month: 'Mar', cost: 236000 },
  { month: 'Apr', cost: 224000 },
  { month: 'May', cost: 220000 },
  { month: 'Jun', cost: 216000 },
];

const revenueExpenseData = [
  { month: 'Jan', revenue: 750000, expenses: 480000 },
  { month: 'Feb', revenue: 780000, expenses: 465000 },
  { month: 'Mar', revenue: 820000, expenses: 472000 },
  { month: 'Apr', revenue: 790000, expenses: 460000 },
  { month: 'May', revenue: 810000, expenses: 455000 },
  { month: 'Jun', revenue: 835000, expenses: 448000 },
];

const co2Data = [
  { month: 'Jan', emissions: 1250 },
  { month: 'Feb', emissions: 1180 },
  { month: 'Mar', emissions: 1350 },
  { month: 'Apr', emissions: 1050 },
  { month: 'May', emissions: 1120 },
  { month: 'Jun', emissions: 980 },
];

export default function Dashboard() {
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-primary-text">Command Center</h2>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-sm text-secondary-text">245 Active</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-on-trip rounded-full"></div>
              <span className="text-sm text-secondary-text">15 On Trip</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-sm text-secondary-text">5 Maintenance</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-64">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-text w-4 h-4" />
            <input type="text" placeholder="Search vehicles..." className="w-full pl-10 pr-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text placeholder-muted-text focus:outline-none focus:ring-2 focus:ring-primary-blue" />
          </div>
          <select className="px-4 py-2 bg-section-bg border border-input-border rounded-lg text-primary-text focus:outline-none focus:ring-2 focus:ring-primary-blue">
            <option>All Status</option>
            <option>Active</option>
            <option>On Trip</option>
            <option>Maintenance</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <div key={kpi.label} className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6 hover:shadow-card transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <kpi.icon className={`w-8 h-8 ${kpi.icon === Activity ? 'text-primary-blue' : kpi.icon === Wrench ? 'text-warning' : 'text-primary-blue'}`} />
              <div className={`flex items-center ${
                kpi.changeType === 'positive' ? 'text-success' :
                kpi.changeType === 'warning' ? 'text-critical' :
                'text-secondary-text'
              }`}>
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm ml-1">{kpi.change}</span>
              </div>
            </div>
            {kpi.isCircular ? (
              <div className="relative">
                <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="3"
                  />
                  <path
                    d="m18,2.0845 a 15.9155,15.9155 0 0,1 0,31.831 a 15.9155,15.9155 0 0,1 0,-31.831"
                    fill="none"
                    stroke="#2563EB"
                    strokeWidth="3"
                    strokeDasharray={`${kpi.value}, 100`}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary-text">{kpi.value}%</span>
                </div>
              </div>
            ) : (
              <div className="text-3xl font-bold text-primary-text mb-1">{kpi.value}</div>
            )}
            <div className="text-sm text-secondary-text">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column - Map and Charts */}
        <div className="lg:col-span-2 space-y-6">
          {/* Live Fleet Map */}
          <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-primary-text">Live Fleet Map</h3>
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span className="text-sm text-secondary-text">Active (185)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-on-trip rounded-full"></div>
                  <span className="text-sm text-secondary-text">On Trip (25)</span>
                </div>
                <div className="flex items-center space-x-1">
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <span className="text-sm text-secondary-text">Maintenance (10)</span>
                </div>
              </div>
            </div>
            {/* Map Placeholder */}
            <div className="h-96 bg-section-bg rounded-xl border-2 border-dashed border-border-color relative overflow-hidden">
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

              {/* Vehicle Markers */}
              <div className="absolute top-1/4 left-1/4">
                <div className="w-6 h-6 bg-success rounded-full border-2 border-card-bg shadow-md flex items-center justify-center">
                  <Truck className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="absolute top-2/3 right-1/3">
                <div className="w-6 h-6 bg-on-trip rounded-full border-2 border-card-bg shadow-md flex items-center justify-center">
                  <Truck className="w-3 h-3 text-white" />
                </div>
              </div>
              <div className="absolute bottom-1/4 left-1/2">
                <div className="w-6 h-6 bg-warning rounded-full border-2 border-card-bg shadow-md flex items-center justify-center">
                  <Truck className="w-3 h-3 text-white" />
                </div>
              </div>

              {/* Zoom Controls */}
              <div className="absolute top-4 right-4 bg-card-bg rounded-lg shadow-soft p-1">
                <button className="w-8 h-8 flex items-center justify-center hover:bg-row-hover rounded">+</button>
                <div className="w-8 h-px bg-border-color my-1"></div>
                <button className="w-8 h-8 flex items-center justify-center hover:bg-row-hover rounded">−</button>
              </div>

              <div className="absolute bottom-4 left-4 text-center">
                <MapPin className="w-6 h-6 text-muted-text mx-auto mb-1" />
                <p className="text-sm text-secondary-text">Real-time GPS Tracking</p>
              </div>
            </div>
          </div>

          {/* Financial Charts */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Fuel Cost Trend */}
            <div className="md:col-span-2 bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
              <h3 className="text-lg font-semibold text-primary-text mb-4">Fuel Cost Trend</h3>
              <LineChart width={500} height={250} data={fuelData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
                <YAxis stroke="#6B7280" fontSize={12} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                  formatter={(value) => [`₹${value?.toLocaleString()}`, 'Fuel Cost']}
                />
                <Line type="monotone" dataKey="cost" stroke="#2563EB" strokeWidth={3} dot={{ fill: '#2563EB', strokeWidth: 2, r: 4 }} />
              </LineChart>
            </div>

            {/* CO2 Summary */}
            <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
              <h3 className="text-lg font-semibold text-primary-text mb-4">CO₂ Emissions</h3>
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary-text">1,247</div>
                  <div className="text-sm text-secondary-text">kg CO₂ this month</div>
                </div>
                <div className="w-full bg-row-hover rounded-full h-2">
                  <div className="bg-success h-2 rounded-full" style={{width: '75%'}}></div>
                </div>
                <div className="text-xs text-center text-muted-text">-8% vs last month</div>
              </div>
            </div>
          </div>

          {/* Revenue vs Expense */}
          <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
            <h3 className="text-lg font-semibold text-primary-text mb-4">Revenue vs Expenses</h3>
            <BarChart width={600} height={250} data={revenueExpenseData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
              <XAxis dataKey="month" stroke="#6B7280" fontSize={12} />
              <YAxis stroke="#6B7280" fontSize={12} />
              <Tooltip
                contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px' }}
                formatter={(value) => [`₹${value?.toLocaleString()}`, '']}
              />
              <Bar dataKey="revenue" fill="#16A34A" name="Revenue" />
              <Bar dataKey="expenses" fill="#DC2626" name="Expenses" />
            </BarChart>
          </div>
        </div>

        {/* Right Column - Operations Panel */}
        <div className="space-y-6">
          {/* Recent Trips */}
          <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
            <h3 className="text-lg font-semibold text-primary-text mb-4">Recent Trips</h3>
            <div className="space-y-3">
              {recentTrips.map((trip) => (
                <div key={trip.id} className="flex items-center justify-between p-3 bg-section-bg rounded-lg">
                  <div>
                    <div className="text-sm font-medium text-primary-text">{trip.id}</div>
                    <div className="text-xs text-secondary-text">{trip.from} → {trip.to}</div>
                    <div className="text-xs text-muted-text">ETA: {trip.eta}</div>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    trip.status === 'completed' ? 'bg-success-bg text-success' :
                    trip.status === 'in_progress' ? 'bg-primary-blue-bg text-primary-blue' :
                    'bg-warning-bg text-warning'
                  }`}>
                    {trip.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Maintenance Alerts */}
          <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
            <h3 className="text-lg font-semibold text-primary-text mb-4">Maintenance Alerts</h3>
            <div className="space-y-3">
              {maintenanceAlerts.map((alert, index) => (
                <div key={index} className="flex items-start space-x-3 p-3 bg-section-bg rounded-lg">
                  <AlertTriangle className={`w-4 h-4 mt-0.5 ${
                    alert.priority === 'high' ? 'text-critical' :
                    alert.priority === 'medium' ? 'text-warning' : 'text-success'
                  }`} />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-primary-text">{alert.vehicle}</div>
                    <div className="text-xs text-secondary-text">{alert.issue}</div>
                    <div className="text-xs text-muted-text">{alert.days} days • {alert.location}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Real-Time Notifications */}
          <div className="bg-card-bg rounded-xl shadow-soft border border-border-color p-6">
            <h3 className="text-lg font-semibold text-primary-text mb-4">Live Notifications</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {notifications.map((notification) => (
                <div key={notification.id} className={`flex items-start space-x-3 p-3 rounded-lg ${!notification.read ? 'bg-primary-blue-bg' : 'bg-section-bg'}`}>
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
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
