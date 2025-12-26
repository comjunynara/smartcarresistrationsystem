
import React from 'react';
import { format, addDays, startOfToday } from 'date-fns';
import { CarType, Reservation } from '../types';

interface Props {
  selectedCar: CarType | null;
  selectedDate: string;
  setSelectedDate: (date: string) => void;
  selectedSlots: number[];
  setSelectedSlots: (slots: number[]) => void;
  reservations: Reservation[];
}

const TimeSelector: React.FC<Props> = ({ 
  selectedCar, 
  selectedDate, 
  setSelectedDate, 
  selectedSlots, 
  setSelectedSlots,
  reservations 
}) => {
  const hours = Array.from({ length: 15 }, (_, i) => i + 8); // 08:00 to 22:00

  const next7Days = Array.from({ length: 7 }, (_, i) => {
    const d = addDays(startOfToday(), i);
    return {
      formatted: format(d, 'yyyy-MM-dd'),
      display: format(d, 'MM/dd'),
      dayName: format(d, 'EEE')
    };
  });

  const getOccupiedSlots = () => {
    if (!selectedCar) return [];
    return reservations
      .filter(r => r.carName === selectedCar && r.date === selectedDate)
      .flatMap(r => Array.from({ length: r.duration }, (_, i) => r.startTime + i));
  };

  const occupiedSlots = getOccupiedSlots();

  const handleSlotToggle = (hour: number) => {
    if (occupiedSlots.includes(hour)) return;

    let newSlots = [...selectedSlots];
    if (newSlots.includes(hour)) {
      newSlots = newSlots.filter(s => s !== hour);
    } else {
      if (newSlots.length >= 8) {
        alert('최대 8시간까지만 예약 가능합니다.');
        return;
      }
      
      // Check for continuity
      if (newSlots.length > 0) {
        const sorted = [...newSlots, hour].sort((a, b) => a - b);
        const isContinuous = sorted[sorted.length - 1] - sorted[0] === sorted.length - 1;
        if (!isContinuous) {
          alert('예약 시간은 연속되어야 합니다.');
          return;
        }
      }
      newSlots.push(hour);
    }
    setSelectedSlots(newSlots.sort((a, b) => a - b));
  };

  return (
    <div className="space-y-6">
      {/* Date Strip */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {next7Days.map((day) => (
          <button
            key={day.formatted}
            onClick={() => {
              setSelectedDate(day.formatted);
              setSelectedSlots([]);
            }}
            className={`
              flex-shrink-0 w-16 h-20 rounded-xl flex flex-col items-center justify-center transition-colors
              ${selectedDate === day.formatted 
                ? 'bg-indigo-600 text-white shadow-lg' 
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }
            `}
          >
            <span className="text-xs uppercase font-medium">{day.dayName}</span>
            <span className="text-lg font-bold">{day.display.split('/')[1]}</span>
          </button>
        ))}
      </div>

      {/* Hour Grid */}
      <div>
        <h3 className="text-sm font-semibold text-gray-600 mb-3 flex items-center justify-between">
          <span>시간 선택 ({selectedDate})</span>
          <span className="text-xs font-normal text-gray-400">선택한 시간: {selectedSlots.length}시간 / 8시간</span>
        </h3>
        {!selectedCar ? (
          <div className="text-center py-10 bg-gray-50 rounded-xl border border-dashed border-gray-300 text-gray-400 italic">
            먼저 차량을 선택해 주세요.
          </div>
        ) : (
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
            {hours.map((h) => {
              const isOccupied = occupiedSlots.includes(h);
              const isSelected = selectedSlots.includes(h);
              
              return (
                <button
                  key={h}
                  disabled={isOccupied}
                  onClick={() => handleSlotToggle(h)}
                  className={`
                    py-3 rounded-lg text-sm font-medium border-2 transition-all
                    ${isOccupied
                      ? 'bg-gray-100 border-transparent text-gray-300 cursor-not-allowed line-through'
                      : isSelected
                        ? 'bg-indigo-100 border-indigo-500 text-indigo-700 shadow-sm'
                        : 'bg-white border-gray-100 text-gray-700 hover:border-indigo-200'
                    }
                  `}
                >
                  {`${String(h).padStart(2, '0')}:00`}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeSelector;
