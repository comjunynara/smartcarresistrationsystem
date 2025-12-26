
import React from 'react';
import { CarType } from '../types';

interface Props {
  selectedCar: CarType | null;
  selectedDate: string;
  selectedSlots: number[];
  selectedUser: string;
  onConfirm: () => void;
  compact?: boolean;
}

const ReservationSummary: React.FC<Props> = ({
  selectedCar,
  selectedDate,
  selectedSlots,
  selectedUser,
  compact = false
}) => {
  const isValid = selectedCar && selectedDate && selectedSlots.length > 0 && selectedUser;

  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm">
        <div className="flex items-center gap-3">
          <span className="text-gray-400 font-medium">선택 차량:</span>
          <span className={`font-bold ${selectedCar ? 'text-indigo-600' : 'text-gray-300 italic'}`}>
            {selectedCar || '차량 미선택'}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 font-medium">예약 일시:</span>
          <span className={`font-bold ${selectedSlots.length > 0 ? 'text-indigo-600' : 'text-gray-300 italic'}`}>
            {selectedDate} {selectedSlots.length > 0 ? `(${Math.min(...selectedSlots)}:00 ~ ${Math.max(...selectedSlots) + 1}:00)` : ''}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-400 font-medium">예약자:</span>
          <span className={`font-bold ${selectedUser ? 'text-indigo-600' : 'text-gray-300 italic'}`}>
            {selectedUser || '사용자 미선택'}
          </span>
        </div>
      </div>
    );
  }

  // Original fallback UI (though we mainly use compact now)
  return (
    <div className="bg-indigo-900 text-white p-6 rounded-2xl shadow-xl">
      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <svg className="w-6 h-6 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        예약 요약
      </h2>
      <div className="space-y-4">
        <div className="flex justify-between border-b border-indigo-800 pb-2">
          <span className="text-indigo-300 text-sm">차량</span>
          <span className="font-semibold">{selectedCar || '미선택'}</span>
        </div>
        <div className="flex justify-between border-b border-indigo-800 pb-2">
          <span className="text-indigo-300 text-sm">일자</span>
          <span className="font-semibold">{selectedDate}</span>
        </div>
        <div className="flex justify-between border-b border-indigo-800 pb-2">
          <span className="text-indigo-300 text-sm">예약자</span>
          <span className="font-semibold">{selectedUser || '미선택'}</span>
        </div>
      </div>
    </div>
  );
};

export default ReservationSummary;
