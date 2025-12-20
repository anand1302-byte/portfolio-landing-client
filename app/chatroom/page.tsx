'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Filter, BedDouble, Home } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';

export default function ChatroomPage() {
  const [selectedDate, setSelectedDate] = useState(new Date(2018, 2, 12));
  const [viewDays, setViewDays] = useState(8);

  const rooms = [
    { id: 114, name: '1 Single Room Ensuite', beds: 1 },
    { id: 114, name: '2 Twin or Double Room', beds: 2 },
    { id: 114, name: '3 Triple Room Ensuite', beds: 3 },
    { id: 131, name: '3 Triple Room Shared', beds: 1 },
    { id: 131, name: '4 Quadruple Room Shared', beds: 2 },
    { id: 132, name: '1 Single Room Shared', beds: 1 },
    { id: 132, name: '2 Twin or Double Room', beds: 2 },
    { id: 133, name: '1 Single Room Shared', beds: 1 },
    { id: 133, name: '2 Twin or Double Room', beds: 2 },
    { id: 134, name: '1 Single Room Shared', beds: 1 },
    { id: 134, name: '2 Double Room Shared', beds: 2 },
    { id: 135, name: '1 Single Room Shared', beds: 1 },
    { id: 135, name: '2 Double Room Shared', beds: 2 },
    { id: 141, name: '6 Bed Private Room', beds: 1 },
    { id: 141, name: '8 Bed Private Room', beds: 2 },
  ];

  const bookings = [
    { room: 0, guest: 'Andrea Negro', start: 1, end: 3, color: 'bg-green-600' },
    { room: 1, guest: 'Andrea Negro (2)', start: 1, end: 3, color: 'bg-green-600' },
    { room: 0, guest: 'Marie Elisha Tajan (2)', start: 3, end: 7, color: 'bg-blue-800' },
    { room: 1, guest: 'Marie Elisha Tajan', start: 3, end: 7, color: 'bg-blue-800' },
    { room: 3, guest: 'Florian Gehaja', start: 4, end: 7, color: 'bg-blue-800' },
    { room: 4, guest: 'Florian Gehaja (2)', start: 4, end: 7, color: 'bg-blue-800' },
    { room: 5, guest: 'Greta Adamku', start: 1, end: 3, color: 'bg-green-600' },
    { room: 5, guest: 'Natalia Barsuk', start: 3, end: 6, color: 'bg-blue-800' },
    { room: 7, guest: 'Maria Patrick', start: 1, end: 3, color: 'bg-green-600' },
    { room: 7, guest: 'Harold Goret', start: 3, end: 8, color: 'bg-blue-800' },
  ];

  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < viewDays; i++) {
      const date = new Date(selectedDate);
      date.setDate(date.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dates = generateDates();
  const dayNames = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

  return (
    <DashboardLayout>
      <div className="h-full p-6">
        {/* Calendar Grid */}
        <div className="bg-white rounded-lg shadow-sm h-full flex flex-col">
          <div className="flex-1 overflow-hidden">
            <div className="h-full overflow-auto">
              <div className="min-w-max">
                {/* Header Row */}
                <div className="flex border-b border-gray-200 bg-gray-50 sticky top-0 z-10">
                  <div className="w-64 p-3 font-semibold text-sm border-r border-gray-200">ROOMS</div>
                  <div className="w-16 p-3 font-semibold text-sm text-center border-r border-gray-200">BED</div>
                  {dates.map((date, idx) => (
                    <div key={idx} className="w-40 border-r border-gray-200">
                      <div className={`text-center p-2 text-xs font-semibold ${
                        date.getDay() === 6 ? 'bg-red-50 text-red-700' : 
                        date.getDay() === 0 ? 'bg-orange-50 text-orange-700' : 
                        'text-gray-700'
                      }`}>
                        {dayNames[date.getDay()]} {date.getDate()} {monthNames[date.getMonth()]}
                      </div>
                      <div className="text-center py-1 text-xs text-gray-600 border-t border-gray-200">
                        {idx < 3 ? '24.00 EUR' : idx < 5 ? '36.00 EUR' : idx === 5 ? '45.00 EUR' : '32.00 EUR'}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Room Rows */}
                {rooms.map((room, roomIdx) => (
                  <div key={roomIdx} className="flex border-b border-gray-200 hover:bg-gray-50 group min-h-[60px]">
                    <div className={`w-64 p-3 text-sm border-r border-gray-200 ${roomIdx % 3 === 0 ? 'bg-orange-50' : ''}`}>
                      {roomIdx % 3 === 0 && (
                        <div className="font-semibold text-gray-700 mb-1">
                          <Home className="inline w-4 h-4 mr-1" />
                          {room.id}
                        </div>
                      )}
                      <div className="text-gray-600">{room.name}</div>
                    </div>
                    <div className="w-16 p-3 text-center border-r border-gray-200 text-sm">
                      <BedDouble className="w-5 h-5 mx-auto text-gray-600" />
                      {room.beds}
                    </div>
                    <div className="flex-1 flex relative">
                      {dates.map((date, dateIdx) => (
                        <div key={dateIdx} className="w-40 border-r border-gray-200 hover:bg-blue-50 cursor-pointer transition-colors min-h-[60px]"></div>
                      ))}
                      
                      {/* Render bookings for this room */}
                      {bookings
                        .filter(b => b.room === roomIdx)
                        .map((booking, bIdx) => (
                          <div
                            key={bIdx}
                            className={`absolute h-8 ${booking.color} text-white text-xs px-2 py-1 rounded shadow-md top-1/2 -translate-y-1/2 flex items-center cursor-pointer hover:shadow-lg transition-shadow`}
                            style={{
                              left: `${booking.start * 160}px`,
                              width: `${(booking.end - booking.start) * 160 - 8}px`
                            }}
                          >
                            <span className="truncate font-medium">{booking.guest}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Legend */}
          <div className="border-t border-gray-200 p-4 bg-white">
            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-600 rounded"></div>
                <span className="text-gray-700">Check-in</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-800 rounded"></div>
                <span className="text-gray-700">Occupied</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-gray-700">Check-out</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-gray-600 rounded"></div>
                <span className="text-gray-700">Reserved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}