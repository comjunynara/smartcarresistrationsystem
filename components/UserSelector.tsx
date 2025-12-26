
import React from 'react';

interface Props {
  users: string[];
  selectedUser: string;
  onSelect: (user: string) => void;
  topUser: string | null;
}

const UserSelector: React.FC<Props> = ({ users, selectedUser, onSelect, topUser }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {users.map((user) => {
        const isSelected = selectedUser === user;
        const isTop = topUser === user;

        return (
          <button
            key={user}
            onClick={() => onSelect(user)}
            className={`
              relative flex items-center justify-center px-4 py-4 rounded-xl border-2 transition-all duration-200 font-medium text-sm
              ${isSelected
                ? 'bg-indigo-50 border-indigo-600 text-indigo-700 shadow-sm z-10'
                : 'bg-white border-gray-100 text-gray-600 hover:border-indigo-200'
              }
              ${isTop ? 'ring-2 ring-yellow-400 ring-offset-2' : ''}
            `}
          >
            <span className="flex items-center gap-2">
              {isSelected && (
                <svg className="w-4 h-4 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
              {user}
            </span>
            {isTop && (
              <span className="absolute -top-2 -right-2 bg-yellow-400 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold shadow-sm">
                BEST
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default UserSelector;
