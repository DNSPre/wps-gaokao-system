import React from 'react';
import { NavigationBar } from './NavigationBar';
import { DocumentTabBar } from './DocumentTabBar';
import { SidebarMenu } from './SidebarMenu';

// Icons (可以使用 lucide-react 或自定义 SVG)
const HomeIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const StarIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
  </svg>
);

const UserIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const WpsLogoIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 16 11" fill="none">
    <defs>
      <linearGradient id="wpsLogoGrad" x1="50%" y1="0%" x2="50%" y2="100%">
        <stop offset="0%" stopColor="#FF1C1F" />
        <stop offset="100%" stopColor="#FF4A04" />
      </linearGradient>
    </defs>
    <path fill="url(#wpsLogoGrad)" d="M7.646 0L0 10.456h3.854L8 3.142l4.146 7.314H16L8.354 0H7.646z" />
  </svg>
);

export const HomePage: React.FC = () => {
  // Navigation items
  const navItems = [
    { icon: <HomeIcon />, label: '首页', active: true },
    { icon: <SearchIcon />, label: '搜索' },
    { icon: <StarIcon />, label: '收藏' },
    { icon: <UserIcon />, label: '我的' },
  ];

  // Document tabs
  const tabs = [
    { id: 'wps', label: 'WPS Office', icon: <WpsLogoIcon />, active: true },
  ];

  // Sidebar menu groups
  const menuGroups = [
    {
      title: '高考志愿',
      items: [
        { id: 'home', label: '首页', active: true },
        { id: 'university', label: '找大学' },
        { id: 'major', label: '选专业' },
        { id: 'ai', label: 'AI志愿' },
        { id: 'recommend', label: '智能推荐' },
      ],
    },
    {
      title: '工具',
      items: [
        { id: 'compare', label: '院校对比' },
        { id: 'favorite', label: '我的收藏' },
        { id: 'history', label: '历史记录' },
      ],
    },
  ];

  return (
    <div className="h-screen w-screen flex bg-gray-50 overflow-hidden">
      {/* Left Navigation */}
      <NavigationBar
        items={navItems}
        user={{ name: '用户' }}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Document Tab Bar */}
        <DocumentTabBar tabs={tabs} />

        {/* Content Layout */}
        <div className="flex-1 flex">
          {/* Sidebar Menu */}
          <SidebarMenu groups={menuGroups} />

          {/* Main Content */}
          <main className="flex-1 bg-white border-l border-gray-200 overflow-auto">
            {/* Homepage Content */}
            <div className="p-lg">
              {/* Page Header */}
              <div className="mb-xl">
                <h1 className="text-h1 text-gray-900">高考志愿填报系统</h1>
                <p className="text-body text-gray-500 mt-sm">
                  智能推荐 · 精准匹配 · 助你金榜题名
                </p>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-4 gap-md mb-xl">
                {[
                  { title: '找大学', desc: '全国院校库', color: 'bg-wps-red' },
                  { title: '选专业', desc: '热门专业推荐', color: 'bg-wps-orange' },
                  { title: 'AI志愿', desc: '智能对话助手', color: 'bg-wps-amber' },
                  { title: '智能推荐', desc: '个性化推荐', color: 'bg-info' },
                ].map((action, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-lg cursor-pointer hover:shadow-hover transition-shadow"
                  >
                    <div className={`w-10 h-10 ${action.color} rounded-md mb-md flex items-center justify-center`}>
                      <span className="text-white text-h3">{action.title.charAt(0)}</span>
                    </div>
                    <h3 className="text-h3 text-gray-900 mb-xs">{action.title}</h3>
                    <p className="text-caption text-gray-500">{action.desc}</p>
                  </div>
                ))}
              </div>

              {/* Score Input Section */}
              <div className="bg-gray-50 rounded-lg p-lg mb-xl">
                <h2 className="text-h2 text-gray-900 mb-md">智能推荐院校</h2>
                <div className="grid grid-cols-5 gap-md">
                  <div>
                    <label className="text-caption text-gray-500 block mb-xs">高考省份</label>
                    <select className="w-full h-10 px-sm border border-gray-200 rounded-md text-body">
                      <option>请选择</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-caption text-gray-500 block mb-xs">高考批次</label>
                    <select className="w-full h-10 px-sm border border-gray-200 rounded-md text-body">
                      <option>请选择</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-caption text-gray-500 block mb-xs">选考科目</label>
                    <select className="w-full h-10 px-sm border border-gray-200 rounded-md text-body">
                      <option>请选择</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-caption text-gray-500 block mb-xs">高考分数</label>
                    <input
                      type="number"
                      placeholder="请输入"
                      className="w-full h-10 px-sm border border-gray-200 rounded-md text-body"
                    />
                  </div>
                  <div>
                    <label className="text-caption text-gray-500 block mb-xs">位次排名</label>
                    <input
                      type="number"
                      placeholder="请输入"
                      className="w-full h-10 px-sm border border-gray-200 rounded-md text-body"
                    />
                  </div>
                </div>
                <button className="mt-md px-xl h-10 bg-wps-red text-white rounded-md hover:bg-wps-orange transition-colors">
                  开始推荐
                </button>
              </div>

              {/* Popular Universities */}
              <div className="mb-xl">
                <h2 className="text-h2 text-gray-900 mb-md">热门院校</h2>
                <div className="grid grid-cols-3 gap-md">
                  {['清华大学', '北京大学', '复旦大学', '浙江大学', '上海交通大学', '南京大学'].map((uni, index) => (
                    <div
                      key={index}
                      className="bg-white border border-gray-200 rounded-lg p-md hover:shadow-hover transition-shadow cursor-pointer"
                    >
                      <div className="flex items-center gap-md">
                        <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center">
                          <span className="text-h3 text-gray-400">{uni.charAt(0)}</span>
                        </div>
                        <div>
                          <h3 className="text-h3 text-gray-900">{uni}</h3>
                          <p className="text-caption text-gray-500">985 · 211 · 双一流</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default HomePage;