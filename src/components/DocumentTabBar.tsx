import React from 'react';

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  active?: boolean;
}

interface DocumentTabBarProps {
  tabs: Tab[];
  onTabChange?: (tabId: string) => void;
  onPrevPage?: () => void;
  onNextPage?: () => void;
}

export const DocumentTabBar: React.FC<DocumentTabBarProps> = ({
  tabs,
  onTabChange,
  onPrevPage,
  onNextPage,
}) => {
  return (
    <div className="h-10 px-sm flex items-center justify-between bg-white border-b border-gray-200">
      {/* Tab List */}
      <div className="flex items-center gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange?.(tab.id)}
            className={`
              h-8 px-3 rounded-sm flex items-center gap-2
              text-caption transition-colors duration-200
              ${tab.active
                ? 'bg-gray-100 text-gray-900'
                : 'text-gray-500 hover:bg-gray-50'
              }
            `}
          >
            {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Page Navigation */}
      <div className="flex items-center gap-1">
        <button
          onClick={onPrevPage}
          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-sm transition-colors"
          aria-label="上一页"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={onNextPage}
          className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-sm transition-colors"
          aria-label="下一页"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default DocumentTabBar;