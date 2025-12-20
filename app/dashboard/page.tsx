'use client';

import React, { useState } from 'react';
import { ChevronRight, Star, Users, TrendingUp, Calendar, DollarSign, Building2, UserCheck, ArrowUpRight, Eye, MoreVertical } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

const HotelDashboard = () => {
  const [activeTab, setActiveTab] = useState('arrival');

  const stats = [
    { count: '74', label: 'Today\'s Arrivals', color: 'bg-blue-600', icon: UserCheck, change: '+12%', changeType: 'increase' },
    { count: '142', label: 'Departures', color: 'bg-emerald-600', icon: Calendar, change: '+8%', changeType: 'increase' },
    { count: '1,548', label: 'In-House Guests', color: 'bg-purple-600', icon: Building2, change: '+15%', changeType: 'increase' },
    { count: '78%', label: 'Occupancy Rate', color: 'bg-orange-600', icon: TrendingUp, change: '+5%', changeType: 'increase' },
    { count: '€12,450', label: 'Daily Revenue', color: 'bg-rose-600', icon: DollarSign, change: '+22%', changeType: 'increase' },
  ];

  const reservations = [
    { guest: 'John Smith', conf: 'RES001', room: '101', rate: 'Standard', status: 'confirmed', checkIn: '2024-03-15', nights: 3 },
    { guest: 'Jane Doe', conf: 'RES002', room: '205', rate: 'Deluxe', status: 'pending', checkIn: '2024-03-15', nights: 2 },
    { guest: 'Mike Johnson', conf: 'RES003', room: '310', rate: 'Suite', status: 'confirmed', checkIn: '2024-03-15', nights: 5 },
    { guest: 'Sarah Wilson', conf: 'RES004', room: '412', rate: 'Premium', status: 'confirmed', checkIn: '2024-03-16', nights: 1 },
    { guest: 'David Brown', conf: 'RES005', room: '208', rate: 'Standard', status: 'pending', checkIn: '2024-03-16', nights: 4 },
  ];

  return (
    <DashboardLayout>
      <div className="h-full overflow-auto bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">Dashboard</h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">Welcome back! Here's what's happening at your hotel today.</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-xs text-gray-500 uppercase tracking-wide">Today</div>
                <div className="text-xs sm:text-sm font-medium text-gray-900">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {stats.map((stat, idx) => {
              const IconComponent = stat.icon;
              return (
                <div key={idx} className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${stat.color}`}>
                      <IconComponent className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="flex items-center text-xs text-emerald-600 font-medium">
                      <ArrowUpRight className="w-3 h-3 mr-1" />
                      {stat.change}
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-4">
                    <div className="text-xl sm:text-2xl font-semibold text-gray-900">{stat.count}</div>
                    <div className="text-xs sm:text-sm text-gray-600">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 lg:gap-8">
            {/* Left Section - Quick Stats */}
            <div className="xl:col-span-1 space-y-4 sm:space-y-6">
              {/* Guest Overview */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4">Guest Overview</h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="p-1.5 bg-yellow-100 rounded-full">
                        <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-600 fill-yellow-600" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-gray-900">VIP Guests</span>
                    </div>
                    <span className="text-base sm:text-lg font-semibold text-gray-900">12</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="p-1.5 bg-gray-100 rounded-full">
                        <Users className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-gray-900">Total Guests</span>
                    </div>
                    <span className="text-base sm:text-lg font-semibold text-gray-900">1,536</span>
                  </div>
                </div>
              </div>

              {/* Occupancy Chart */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h3 className="text-base sm:text-lg font-medium text-gray-900">Occupancy</h3>
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">Live</span>
                </div>
                
                <div className="flex items-center justify-center py-4 sm:py-6">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32">
                    <svg className="w-24 h-24 sm:w-32 sm:h-32 transform -rotate-90" viewBox="0 0 128 128">
                      <circle cx="64" cy="64" r="56" stroke="#f3f4f6" strokeWidth="8" fill="none" />
                      <circle 
                        cx="64" 
                        cy="64" 
                        r="56" 
                        stroke="#10b981" 
                        strokeWidth="8" 
                        fill="none"
                        strokeLinecap="round"
                        strokeDasharray={`${78 * 3.51} 351`}
                        className="transition-all duration-1000 ease-out"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-xl sm:text-2xl font-semibold text-gray-900">78%</div>
                        <div className="text-xs text-gray-500">Occupied</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-3 sm:mt-4">
                  <div className="text-center p-2 sm:p-3 bg-blue-50 rounded-lg">
                    <div className="text-base sm:text-lg font-semibold text-blue-600">74</div>
                    <div className="text-xs text-gray-600">Check-ins</div>
                  </div>
                  <div className="text-center p-2 sm:p-3 bg-emerald-50 rounded-lg">
                    <div className="text-base sm:text-lg font-semibold text-emerald-600">142</div>
                    <div className="text-xs text-gray-600">Check-outs</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Reservations */}
            <div className="xl:col-span-3">
              <div className="bg-white rounded-lg border border-gray-200">
                <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                      <h3 className="text-base sm:text-lg font-medium text-gray-900">Recent Reservations</h3>
                      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
                        <button 
                          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors ${
                            activeTab === 'arrival' 
                              ? 'bg-white text-gray-900 shadow-sm' 
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                          onClick={() => setActiveTab('arrival')}
                        >
                          Arrivals
                        </button>
                        <button 
                          className={`px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors ${
                            activeTab === 'due-out' 
                              ? 'bg-white text-gray-900 shadow-sm' 
                              : 'text-gray-600 hover:text-gray-900'
                          }`}
                          onClick={() => setActiveTab('due-out')}
                        >
                          Departures
                        </button>
                      </div>
                    </div>
                    <button className="flex items-center space-x-2 px-3 sm:px-4 py-2 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors w-fit">
                      <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                      <span className="hidden sm:inline">View All</span>
                      <span className="sm:hidden">View</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[600px]">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Guest</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Confirmation</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Room</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Rate</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                        <th className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {reservations.map((res, idx) => (
                        <tr key={idx} className="hover:bg-gray-50">
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                <span className="text-xs font-medium text-gray-600">{res.guest.split(' ').map(n => n[0]).join('')}</span>
                              </div>
                              <div className="ml-2 sm:ml-3">
                                <div className="text-xs sm:text-sm font-medium text-gray-900">{res.guest}</div>
                                <div className="text-xs text-gray-500">{res.nights} nights</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                            <span className="text-xs sm:text-sm font-mono text-blue-600">{res.conf}</span>
                          </td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                            <span className="text-xs sm:text-sm font-medium text-gray-900">{res.room}</span>
                          </td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap hidden sm:table-cell">
                            <span className="text-xs sm:text-sm text-gray-900">{res.rate}</span>
                          </td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                            <span className={`inline-flex px-1.5 sm:px-2 py-0.5 sm:py-1 text-xs font-medium rounded-full ${
                              res.status === 'confirmed' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {res.status === 'confirmed' ? 'Confirmed' : 'Pending'}
                            </span>
                          </td>
                          <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-right text-sm font-medium">
                            <button className="text-gray-400 hover:text-gray-600 p-1">
                              <MoreVertical className="w-3 h-3 sm:w-4 sm:h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HotelDashboard;