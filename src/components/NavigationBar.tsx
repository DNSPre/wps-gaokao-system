import React from 'react';

interface NavItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

interface NavigationBarProps {
  items: NavItem[];
  user?: {
    name: string;
    avatar?: string;
  };
}

export const NavigationBar: React.FC<NavigationBarProps> = ({ items, user }) => {
  return (
    <nav className="w-nav h-full bg-gray-100 flex flex-col items-center py-md">
      {/* WPS Logo */}
      <div className="w-10 h-10 mb-lg">
        <svg viewBox="0 0 16 10.456" className="w-full h-full">
          <defs>
            <linearGradient id="wpsGradient" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#FF1C1F" />
              <stop offset="100%" stopColor="#FF4A04" />
            </linearGradient>
          </defs>
          <path
            fill="url(#wpsGradient)"
            d="M7.646 0L0 10.456h3.854L8 3.142l4.146 7.314H16L8.354 0H7.646z"
          />
        </svg>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 flex flex-col items-center gap-md">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className={`
              w-12 h-12 rounded-md flex items-center justify-center
              transition-colors duration-200
              ${item.active
                ? 'bg-white text-wps-red shadow-card'
                : 'text-gray-600 hover:bg-gray-200'
              }
            `}
            title={item.label}
          >
            {item.icon}
          </button>
        ))}
      </div>

      {/* User Avatar */}
      {user && (
        <div className="mt-auto">
          <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span className="w-full h-full flex items-center justify-center text-sm text-gray-600">
                {user.name.charAt(0)}
              </span>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavigationBar;