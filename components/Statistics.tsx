
import React, { useMemo } from 'react';
import { Reservation, CARS, USERS } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  reservations: Reservation[];
}

const Statistics: React.FC<Props> = ({ reservations }) => {
  const chartData = useMemo(() => {
    return CARS.map(car => ({
      name: car,
      hours: reservations
        .filter(r => r.carName === car)
        .reduce((sum, r) => sum + r.duration, 0)
    }));
  }, [reservations]);

  const topUser = useMemo(() => {
    if (reservations.length === 0) return null;
    const userCounts: Record<string, number> = {};
    reservations.forEach(r => {
      userCounts[r.userName] = (userCounts[r.userName] || 0) + r.duration;
    });
    
    let maxHours = -1;
    let userName = '';
    
    Object.entries(userCounts).forEach(([name, hours]) => {
      if (hours > maxHours) {
        maxHours = hours;
        userName = name;
      }
    });

    return { name: userName, hours: maxHours };
  }, [reservations]);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          차량별 월간 이용 시간
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" fontSize={12} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip 
                cursor={{fill: 'transparent'}}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="hours" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={['#6366f1', '#818cf8', '#a5b4fc', '#c7d2fe', '#e0e7ff', '#f5f3ff'][index % 6]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative">
        <h3 className="text-lg font-bold text-gray-800 mb-2">이달의 우수 사용자</h3>
        {topUser ? (
          <div className="flex items-center gap-4 mt-4">
            <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xl">
              {topUser.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm text-gray-500 uppercase font-medium">최다 예약</p>
              <p className="text-xl font-bold text-gray-900">{topUser.name}</p>
              <p className="text-sm text-indigo-600 font-semibold">{topUser.hours}시간 이용 중</p>
            </div>
          </div>
        ) : (
          <p className="text-gray-400 italic text-sm">데이터가 없습니다.</p>
        )}
        <div className="absolute -right-4 -bottom-4 opacity-5">
           <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 20 20">
             <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
           </svg>
        </div>
      </div>
    </div>
  );
};

export default Statistics;
