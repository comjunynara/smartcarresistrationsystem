
import React, { useState, useMemo, useEffect } from 'react';
import { CarType, Reservation, CARS, USERS } from './types';
import CarSelector from './components/CarSelector';
import TimeSelector from './components/TimeSelector';
import UserSelector from './components/UserSelector';
import Statistics from './components/Statistics';
import ReservationSummary from './components/ReservationSummary';
import { format, addDays, startOfToday } from 'date-fns';

const App: React.FC = () => {
  // State
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [selectedCar, setSelectedCar] = useState<CarType | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>(format(new Date(), 'yyyy-MM-dd'));
  const [selectedSlots, setSelectedSlots] = useState<number[]>([]);
  const [selectedUser, setSelectedUser] = useState<string>('');

  // Load mock data on initial mount
  useEffect(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const mockData: Reservation[] = [
      { id: '1', carName: '아이오닉', userName: '송혜교', date: today, startTime: 10, duration: 2 },
      { id: '2', carName: '벤츠', userName: '박보검', date: today, startTime: 14, duration: 3 },
      { id: '3', carName: '트럭', userName: '이순재', date: today, startTime: 9, duration: 8 },
      { id: '4', carName: '아이오닉', userName: '송혜교', date: format(addDays(new Date(), -1), 'yyyy-MM-dd'), startTime: 13, duration: 4 },
      { id: '5', carName: '아이오닉', userName: '전지현', date: format(addDays(new Date(), -2), 'yyyy-MM-dd'), startTime: 9, duration: 2 },
    ];
    setReservations(mockData);
  }, []);

  // Derived state: Top user for the selected car
  const topUserForSelectedCar = useMemo(() => {
    if (!selectedCar) return null;
    
    const carReservations = reservations.filter(r => r.carName === selectedCar);
    if (carReservations.length === 0) return null;

    const userStats: Record<string, number> = {};
    carReservations.forEach(r => {
      userStats[r.userName] = (userStats[r.userName] || 0) + r.duration;
    });

    let topUserName = '';
    let maxHours = -1;

    Object.entries(userStats).forEach(([name, hours]) => {
      if (hours > maxHours) {
        maxHours = hours;
        topUserName = name;
      }
    });

    return topUserName;
  }, [selectedCar, reservations]);

  // Sorted users list: Top user first if a car is selected
  const sortedUsers = useMemo(() => {
    if (!topUserForSelectedCar) return USERS;
    const others = USERS.filter(u => u !== topUserForSelectedCar);
    return [topUserForSelectedCar, ...others];
  }, [topUserForSelectedCar]);

  // Derived state: check if a car is "Currently in Use"
  const carsInUse = useMemo(() => {
    const now = new Date();
    const currentDateStr = format(now, 'yyyy-MM-dd');
    const currentHour = now.getHours();

    return reservations
      .filter(r => r.date === currentDateStr && currentHour >= r.startTime && currentHour < r.startTime + r.duration)
      .map(r => r.carName);
  }, [reservations]);

  const handleReservation = () => {
    if (!selectedCar || !selectedUser || selectedSlots.length === 0) return;

    const sortedSlots = [...selectedSlots].sort((a, b) => a - b);
    const startTime = sortedSlots[0];
    const duration = sortedSlots.length;

    const newReservation: Reservation = {
      id: Math.random().toString(36).substr(2, 9),
      carName: selectedCar,
      userName: selectedUser,
      date: selectedDate,
      startTime,
      duration,
    };

    setReservations(prev => [...prev, newReservation]);
    
    // Reset selection
    setSelectedCar(null);
    setSelectedSlots([]);
    setSelectedUser('');
    
    alert('예약이 완료되었습니다!');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-40">
      <header className="bg-indigo-600 text-white py-6 px-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
            </svg>
            스마트 차량 예약 시스템
          </h1>
          <div className="text-sm font-medium opacity-90">
            {format(new Date(), 'yyyy년 MM월 dd일')}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto mt-8 px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Step 1: Car Selection */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">1</span>
              <h2 className="text-xl font-bold text-gray-800">차량 종류 선택</h2>
            </div>
            <CarSelector 
              selectedCar={selectedCar} 
              onSelect={(car) => {
                setSelectedCar(car);
                setSelectedSlots([]); // Reset slots when car changes
              }} 
              carsInUse={carsInUse}
            />
          </section>

          {/* Step 2: Date & Time Selection */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">2</span>
              <h2 className="text-xl font-bold text-gray-800">사용 일자 및 시간 선택</h2>
            </div>
            <p className="text-sm text-gray-500 mb-4 bg-blue-50 p-3 rounded-lg border border-blue-100 italic">
              ℹ️ 한번에 최대 8시간까지 연속하여 예약 가능합니다.
            </p>
            <TimeSelector 
              selectedCar={selectedCar}
              selectedDate={selectedDate}
              setSelectedDate={setSelectedDate}
              selectedSlots={selectedSlots}
              setSelectedSlots={setSelectedSlots}
              reservations={reservations}
            />
          </section>

          {/* Step 3: User Selection - NOW BUTTONS */}
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-indigo-100 text-indigo-700 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">3</span>
              <h2 className="text-xl font-bold text-gray-800">예약자 선택</h2>
            </div>
            {selectedCar && topUserForSelectedCar && (
              <p className="text-xs font-semibold text-indigo-600 mb-3 bg-indigo-50 px-3 py-2 rounded-lg inline-block">
                🏆 {selectedCar} 최다 이용자인 {topUserForSelectedCar}님이 상단에 배치되었습니다.
              </p>
            )}
            <UserSelector 
              users={sortedUsers}
              selectedUser={selectedUser} 
              onSelect={setSelectedUser}
              topUser={topUserForSelectedCar}
            />
          </section>
        </div>

        {/* Right Column: Statistics */}
        <div className="space-y-8">
          <Statistics reservations={reservations} />
        </div>
      </main>

      {/* FIXED BOTTOM SUMMARY & CONFIRM BUTTON */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-[60] p-4 lg:p-6 animate-slide-up">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-4 justify-between">
          <div className="flex-1 w-full">
            <ReservationSummary 
              selectedCar={selectedCar}
              selectedDate={selectedDate}
              selectedSlots={selectedSlots}
              selectedUser={selectedUser}
              onConfirm={handleReservation}
              compact={true}
            />
          </div>
          <button
            disabled={!selectedCar || !selectedUser || selectedSlots.length === 0}
            onClick={handleReservation}
            className={`
              w-full md:w-auto px-12 py-4 rounded-xl font-bold text-lg transition-all shadow-lg active:scale-95 whitespace-nowrap
              ${(selectedCar && selectedUser && selectedSlots.length > 0)
                ? 'bg-indigo-600 text-white hover:bg-indigo-700' 
                : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
              }
            `}
          >
            예약 확정하기
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
