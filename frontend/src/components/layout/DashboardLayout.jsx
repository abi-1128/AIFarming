import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
    LayoutDashboard, 
    Leaf, 
    CloudSun, 
    Microscope, 
    Calendar, 
    MessageSquare, 
    Library, 
    TrendingUp, 
    LogOut,
    Bell,
    Search,
    User
} from 'lucide-react';

const DashboardLayout = ({ children }) => {
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Overview', path: '/dashboard' },
        { icon: <Leaf size={20} />, label: 'Crop Prediction', path: '/dashboard/prediction' },
        { icon: <CloudSun size={20} />, label: 'Weather', path: '/dashboard/weather' },
        { icon: <Microscope size={20} />, label: 'Disease Detection', path: '/dashboard/disease' },
        { icon: <Calendar size={20} />, label: 'Planner', path: '/dashboard/planner' },
        { icon: <TrendingUp size={20} />, label: 'Market Prices', path: '/dashboard/market' },
        { icon: <MessageSquare size={20} />, label: 'AI Mentor', path: '/dashboard/mentor' },
        { icon: <Library size={20} />, label: 'Learning Center', path: '/dashboard/learning' },
    ];

    return (
        <div className="flex h-screen bg-earth-50">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-earth-100 flex flex-col">
                <div className="p-8 flex items-center gap-3">
                    <Leaf className="text-primary-600 w-8 h-8" />
                    <span className="text-xl font-display font-bold text-earth-900">AI Farming</span>
                </div>

                <nav className="flex-1 px-4 space-y-2 overflow-y-auto">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/dashboard'}
                            className={({ isActive }) => `
                                flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium
                                ${isActive 
                                    ? 'bg-primary-50 text-primary-700 shadow-sm' 
                                    : 'text-earth-500 hover:bg-earth-50 hover:text-earth-900'}
                            `}
                        >
                            {item.icon}
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-6 border-t border-earth-100">
                    <button 
                        onClick={() => { logout(); navigate('/'); }}
                        className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 w-full transition-colors font-medium"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden">
                {/* Header */}
                <header className="h-20 bg-white border-b border-earth-100 flex items-center justify-between px-8">
                    <div className="relative w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-earth-400 w-5 h-5" />
                        <input 
                            type="text" 
                            placeholder="Search records, crops, or help..."
                            className="w-full bg-earth-50 border-none rounded-xl py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-primary-500 text-sm"
                        />
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-earth-400 hover:text-earth-900 hover:bg-earth-50 rounded-full transition-all">
                            <Bell size={22} />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
                        </button>
                        
                        <div className="flex items-center gap-3 pl-6 border-l border-earth-100">
                            <div className="text-right">
                                <p className="text-sm font-bold text-earth-900">{user?.fullName || 'Farmer User'}</p>
                                <p className="text-xs text-earth-500 capitalize">{user?.roles?.[0] || 'Farmer'}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold border border-primary-200">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Scroll Area */}
                <div className="flex-1 overflow-y-auto p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
