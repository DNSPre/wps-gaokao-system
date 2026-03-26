import React from 'react';

interface MenuGroup {
  title: string;
  items: {
    id: string;
    icon?: React.ReactNode;
    label: string;
    badge?: string | number;
    active?: boolean;
  }[];
}

interface SidebarMenuProps {
  groups: MenuGroup[];
  onItemClick?: (itemId: string) => void;
}

export const SidebarMenu: React.FC<SidebarMenuProps> = ({ groups, onItemClick }) => {
  return (
    <aside className="w-sidebar h-full bg-gray-50 border-l border-gray-200 p-sm">
      {groups.map((group, groupIndex) => (
        <div key={groupIndex} className="mb-md last:mb-0">
          {/* Group Title */}
          <h3 className="text-caption text-gray-400 px-sm py-xs uppercase tracking-wider">
            {group.title}
          </h3>

          {/* Menu Items */}
          <div className="space-y-1">
            {group.items.map((item) => (
              <button
                key={item.id}
                onClick={() => onItemClick?.(item.id)}
                className={`
                  w-full h-9 px-sm rounded-sm flex items-center gap-2
                  text-body transition-colors duration-200
                  ${item.active
                    ? 'bg-white text-wps-red shadow-sm'
                    : 'text-gray-700 hover:bg-white/50'
                  }
                `}
              >
                {item.icon && <span className="w-4 h-4">{item.icon}</span>}
                <span className="flex-1 text-left truncate">{item.label}</span>
                {item.badge && (
                  <span className="px-1.5 py-0.5 text-caption bg-wps-red text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      ))}
    </aside>
  );
};

export default SidebarMenu;