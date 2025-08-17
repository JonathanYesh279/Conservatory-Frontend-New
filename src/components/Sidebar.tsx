import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { 
  Home,
  Users, 
  GraduationCap, 
  Music, 
  Calendar, 
  ClipboardList,
  BarChart3,
  Settings,
  Search
} from 'lucide-react'

const navigation = [
  { name: 'לוח בקרה', href: '/dashboard', icon: Home },
  { name: 'תלמידים', href: '/students', icon: Users },
  { name: 'מורים', href: '/teachers', icon: GraduationCap },
  { name: 'תזמורות', href: '/orchestras', icon: Music },
  { name: 'חזרות', href: '/rehearsals', icon: Calendar },
  { name: 'בגרות', href: '/bagrut', icon: ClipboardList },
  { name: 'דוחות', href: '/reports', icon: BarChart3 },
  { name: 'הגדרות', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')

  const isActive = (path: string) => location.pathname === path

  return (
    <div className="fixed top-0 right-0 w-[280px] h-screen bg-white border-l border-gray-200 shadow-[-4px_0_6px_-1px_rgba(0,0,0,0.1)] z-[1000] rtl">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="text-right font-reisinger-michal font-semibold text-xl text-gray-800">
          בית ספר למוזיקה
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-gray-100">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="חיפוש..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-10 pl-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm font-reisinger-michal text-right rtl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href)
            
            return (
              <Link
                key={item.name}
                to={item.href}
                className={`flex items-center gap-3 px-4 py-3 mx-3 rounded-lg text-sm font-medium transition-all duration-150 rtl font-reisinger-michal ${
                  active
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-700'
                }`}
              >
                <Icon className="w-5 h-5 ml-2" />
                <span className="flex-1 text-right">{item.name}</span>
              </Link>
            )
          })}
        </div>
      </nav>
    </div>
  )
}