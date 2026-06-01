import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FolderUp, Wallet, Vote, Megaphone, BookOpen, LogOut, Home, Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import AnimatedLogo from './AnimatedLogo';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { to: '/app', icon: Home, label: 'Accueil' },
    { to: '/app/collector', icon: FolderUp, label: 'Collecteur' },
    { to: '/app/treasury', icon: Wallet, label: 'Trésorerie' },
    { to: '/app/votes', icon: Vote, label: 'Votes' },
    { to: '/app/announcements', icon: Megaphone, label: 'Annonces' },
    { to: '/app/library', icon: BookOpen, label: 'Bibliothèque' },
  ];

  return (
    <div className="min-h-screen flex bg-plum">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 ${collapsed ? 'w-[72px]' : 'w-[280px]'} bg-white border-r border-gray-200 flex flex-col transform transition-all duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Logo */}
        <div className={`h-20 flex items-center ${collapsed ? 'justify-center px-2' : 'justify-between px-6'} border-b border-gray-100`}>
          {!collapsed && <AnimatedLogo size="md" variant="dark" />}
          {collapsed && (
            <svg width="32" height="32" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(24, 24) rotate(90)">
                <path d="M-7 -2V-7C-7 -13 -4 -17 0 -17C4 -17 7 -13 7 -7V-2" stroke="#5c2434" strokeWidth="3.5" strokeLinecap="round" fill="none"/>
                <rect x="-11" y="-2" width="22" height="18" rx="6" fill="#5c2434"/>
                <circle cx="0" cy="5.5" r="2.8" fill="white"/>
                <rect x="-1.2" y="7" width="2.4" height="5" rx="1.2" fill="white"/>
              </g>
            </svg>
          )}
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className={`flex-1 ${collapsed ? 'px-2' : 'px-3'} py-4 space-y-1 overflow-y-auto`}>
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/app'}
              onClick={() => setSidebarOpen(false)}
              title={collapsed ? label : undefined}
              className={({ isActive }) =>
                `flex items-center ${collapsed ? 'justify-center' : 'gap-3'} ${collapsed ? 'px-2' : 'px-3'} py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? 'bg-tan text-white'
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`
              }
            >
              <Icon size={18} />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Collapse toggle */}
        <div className="hidden lg:flex justify-center py-2 border-t border-gray-100">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            title={collapsed ? 'Agrandir' : 'Réduire'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* User section */}
        <div className={`${collapsed ? 'px-2' : 'p-4'} border-t border-gray-100`}>
          {!collapsed ? (
            <>
              <div className="flex items-center gap-3 mb-3 px-2">
                <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-sm font-semibold text-gray-700">
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{user?.full_name}</p>
                  <p className="text-xs text-gray-500 capitalize">{user?.role === 'delegate' ? 'Délégué' : user?.role}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-900 text-sm w-full px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <LogOut size={16} />
                <span>Déconnexion</span>
              </button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 py-2">
              <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center text-sm font-semibold text-gray-700">
                {user?.full_name?.charAt(0) || 'U'}
              </div>
              <button
                onClick={handleLogout}
                className="p-2 text-gray-400 hover:text-gray-900 rounded-lg hover:bg-gray-100 transition-colors"
                title="Déconnexion"
              >
                <LogOut size={16} />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar (mobile) */}
        <header className="h-16 flex items-center px-6 border-b border-gray-100 bg-white lg:hidden">
          <button onClick={() => setSidebarOpen(true)} className="text-gray-600 hover:text-gray-900">
            <Menu size={22} />
          </button>
          <div className="ml-4">
            <AnimatedLogo size="sm" variant="dark" />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <div className="max-w-6xl mx-auto px-6 py-8 lg:px-8 lg:py-10">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
