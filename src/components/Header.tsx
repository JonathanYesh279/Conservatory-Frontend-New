import { Bell, Calendar, Settings, Music } from 'lucide-react'

export default function Header() {
  return (
    <header className="fixed top-0 right-[280px] left-0 h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-[999]" style={{ direction: 'rtl' }}>
      {/* Right side (RTL) - Brand/Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Music className="w-5 h-5 text-white" />
        </div>
        <span className="text-lg font-semibold text-gray-900 font-reisinger-michal">
          קונסרבטוריון
        </span>
      </div>

      {/* Left side (RTL) - User Controls */}
      <div className="flex items-center gap-4" style={{ direction: 'ltr' }}>
        {/* Notification Icon */}
        <button className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-gray-100 hover:border-gray-300 transition-all duration-150 ease-in-out cursor-pointer">
          <Bell className="w-5 h-5 text-gray-600" />
        </button>

        {/* Calendar Icon */}
        <button className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-gray-100 hover:border-gray-300 transition-all duration-150 ease-in-out cursor-pointer">
          <Calendar className="w-5 h-5 text-gray-600" />
        </button>

        {/* Settings Icon */}
        <button className="w-10 h-10 rounded-lg bg-gray-50 border border-gray-200 flex items-center justify-center hover:bg-gray-100 hover:border-gray-300 transition-all duration-150 ease-in-out cursor-pointer">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>

        {/* User Avatar */}
        <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center cursor-pointer">
          <span className="text-sm font-semibold text-white font-reisinger-michal">מ</span>
        </div>
      </div>
    </header>
  )
}