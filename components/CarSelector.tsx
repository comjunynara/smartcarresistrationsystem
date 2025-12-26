
import React from 'react';
import { CarType, CARS } from '../types';

interface Props {
  selectedCar: CarType | null;
  onSelect: (car: CarType) => void;
  carsInUse: CarType[];
}

const CarSelector: React.FC<Props> = ({ selectedCar, onSelect, carsInUse }) => {
  const getCarIcon = (car: CarType) => {
    switch (car) {
      case '아이오닉': return '⚡';
      case '벤츠': return '⭐';
      case '트럭': return '🚛';
      case '카니발': return '🚐';
      case '소나타': return '🚗';
      case '스타렉스': return '🚐';
      default: return '🚘';
    }
  };

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
      {CARS.map((car) => {
        const isInUse = carsInUse.includes(car);
        const isSelected = selectedCar === car;

        return (
          <button
            key={car}
            disabled={isInUse}
            onClick={() => onSelect(car)}
            className={`
              relative flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all duration-200
              ${isInUse 
                ? 'bg-gray-100 border-gray-200 opacity-50 cursor-not-allowed' 
                : isSelected
                  ? 'bg-indigo-50 border-indigo-600 shadow-md transform scale-105'
                  : 'bg-white border-gray-100 hover:border-indigo-300 hover:shadow-sm'
              }
            `}
          >
            <span className="text-4xl mb-2">{getCarIcon(car)}</span>
            <span className={`font-semibold ${isSelected ? 'text-indigo-700' : 'text-gray-700'}`}>
              {car}
            </span>
            {isInUse && (
              <span className="absolute top-2 right-2 px-2 py-0.5 bg-red-100 text-red-600 text-[10px] font-bold rounded">
                사용중
              </span>
            )}
            {isSelected && !isInUse && (
              <div className="absolute top-2 right-2 text-indigo-600">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default CarSelector;
