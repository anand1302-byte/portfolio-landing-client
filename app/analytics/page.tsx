'use client';

import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Users, Calendar, DollarSign, BarChart3, PieChart, Activity, Download, Filter } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const AnalyticsPage = () => {
  const [timeRange, setTimeRange] = useState('7d');

  const metrics = [
    { label: 'Total Revenue', value: '€45,230', change: '+12.5%', trend: 'up', icon: DollarSign },
    { label: 'Bookings', value: '1,234', change: '+8.2%', trend: 'up', icon: Calendar },
    { label: 'Occupancy Rate', value: '78.5%', change: '-2.1%', trend: 'down', icon: Users },
    { label: 'Avg. Daily Rate', value: '€125', change: '+5.3%', trend: 'up', icon: TrendingUp }
  ];

  const revenueData = [
    { month: 'Jan', revenue: 32000, bookings: 180 },
    { month: 'Feb', revenue: 28000, bookings: 165 },
    { month: 'Mar', revenue: 35000, bookings: 195 },
    { month: 'Apr', revenue: 42000, bookings: 220 },
    { month: 'May', revenue: 45000, bookings: 240 },
    { month: 'Jun', revenue: 38000, bookings: 210 }
  ];

  const roomTypes = [
    { type: 'Standard', bookings: 45, percentage: 35, color: 'bg-blue-500' },
    { type: 'Deluxe', bookings: 32, percentage: 25, color: 'bg-emerald-500' },
    { type: 'Suite', bookings: 28, percentage: 22, color: 'bg-purple-500' },
    { type: 'Premium', bookings: 23, percentage: 18, color: 'bg-orange-500' }
  ];

  return (
    <DashboardLayout>
      <div className="h-full overflow-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Analytics</h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Track your hotel performance and insights</p>
            </div>
            <div className="flex items-center gap-3">
              <select 
                value={timeRange} 
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="7d">Last 7 days</option>
                <option value="30d">Last 30 days</option>
                <option value="90d">Last 3 months</option>
                <option value="1y">Last year</option>
              </select>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
            {metrics.map((metric, idx) => {
              const IconComponent = metric.icon;
              const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown;
              return (
                <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      <IconComponent className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className={`flex items-center gap-1 text-xs font-medium ${
                      metric.trend === 'up' ? 'text-emerald-600' : 'text-red-600'
                    }`}>
                      <TrendIcon className="w-3 h-3" />
                      {metric.change}
                    </div>
                  </div>
                  <div>
                    <div className="text-2xl font-semibold text-gray-900">{metric.value}</div>
                    <div className="text-sm text-gray-600">{metric.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
            {/* Revenue Chart */}
            <div className="xl:col-span-2">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-medium text-gray-900">Revenue Trend</h3>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-600">Revenue</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                      <span className="text-gray-600">Bookings</span>
                    </div>
                  </div>
                </div>
                
                {/* Simple Bar Chart */}
                <div className="space-y-4">
                  {revenueData.map((data, idx) => (
                    <div key={idx} className="flex items-center gap-4">
                      <div className="w-8 text-xs text-gray-600">{data.month}</div>
                      <div className="flex-1 flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                          <div 
                            className="h-full bg-blue-500 rounded-full transition-all duration-500"
                            style={{ width: `${(data.revenue / 50000) * 100}%` }}
                          ></div>
                          <div className="absolute inset-0 flex items-center justify-center text-xs font-medium text-white">
                            €{(data.revenue / 1000).toFixed(0)}k
                          </div>
                        </div>
                        <div className="w-16 text-xs text-gray-600 text-right">{data.bookings}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Room Types Distribution */}
            <div className="xl:col-span-1">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-6">Room Types</h3>
                
                {/* Pie Chart Representation */}
                <div className="flex items-center justify-center mb-6">
                  <div className="relative w-32 h-32">
                    <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 128 128">
                      <circle cx="64" cy="64" r="56" stroke="#f3f4f6" strokeWidth="16" fill="none" />
                      <circle 
                        cx="64" 
                        cy="64" 
                        r="56" 
                        stroke="#3b82f6" 
                        strokeWidth="16" 
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${35 * 3.51} 351`}
                        strokeDashoffset="0"
                      />
                      <circle 
                        cx="64" 
                        cy="64" 
                        r="56" 
                        stroke="#10b981" 
                        strokeWidth="16" 
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${25 * 3.51} 351`}
                        strokeDashoffset={`-${35 * 3.51}`}
                      />
                      <circle 
                        cx="64" 
                        cy="64" 
                        r="56" 
                        stroke="#8b5cf6" 
                        strokeWidth="16" 
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${22 * 3.51} 351`}
                        strokeDashoffset={`-${(35 + 25) * 3.51}`}
                      />
                      <circle 
                        cx="64" 
                        cy="64" 
                        r="56" 
                        stroke="#f97316" 
                        strokeWidth="16" 
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${18 * 3.51} 351`}
                        strokeDashoffset={`-${(35 + 25 + 22) * 3.51}`}
                      />
                    </svg>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {roomTypes.map((room, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${room.color}`}></div>
                        <span className="text-sm text-gray-700">{room.type}</span>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-gray-900">{room.bookings}</div>
                        <div className="text-xs text-gray-500">{room.percentage}%</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Additional Analytics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mt-8">
            {/* Performance Metrics */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Performance Metrics</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Activity className="w-5 h-5 text-blue-600" />
                    <span className="text-sm font-medium text-gray-900">Average Stay Duration</span>
                  </div>
                  <span className="text-sm font-semibold text-blue-600">3.2 days</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-emerald-600" />
                    <span className="text-sm font-medium text-gray-900">Guest Satisfaction</span>
                  </div>
                  <span className="text-sm font-semibold text-emerald-600">4.8/5.0</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-purple-600" />
                    <span className="text-sm font-medium text-gray-900">Repeat Customers</span>
                  </div>
                  <span className="text-sm font-semibold text-purple-600">32%</span>
                </div>
                
                <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <PieChart className="w-5 h-5 text-orange-600" />
                    <span className="text-sm font-medium text-gray-900">Cancellation Rate</span>
                  </div>
                  <span className="text-sm font-semibold text-orange-600">5.2%</span>
                </div>
              </div>
            </div>

            {/* Top Performing Periods */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-6">Peak Performance</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Monday</span>
                    <span className="text-sm font-medium">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{width: '85%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Tuesday</span>
                    <span className="text-sm font-medium">72%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{width: '72%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Wednesday</span>
                    <span className="text-sm font-medium">68%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-500 h-2 rounded-full" style={{width: '68%'}}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Weekend</span>
                    <span className="text-sm font-medium">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{width: '92%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsPage;