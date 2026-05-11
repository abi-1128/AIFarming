import React from 'react';
import { motion } from 'framer-motion';
import { 
    CloudSun, 
    Droplets, 
    Thermometer, 
    Wind,
    TrendingUp,
    AlertCircle,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    AreaChart,
    Area 
} from 'recharts';

const data = [
  { name: 'Jan', yield: 4000 },
  { name: 'Feb', yield: 3000 },
  { name: 'Mar', yield: 5000 },
  { name: 'Apr', yield: 2780 },
  { name: 'May', yield: 1890 },
  { name: 'Jun', yield: 2390 },
];

const DashboardOverview = () => {
    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-display font-bold text-earth-950">Farming Overview</h1>
                    <p className="text-earth-500 mt-1">Here's what's happening on your farm today.</p>
                </div>
                <div className="flex gap-3">
                    <button className="btn-secondary py-2 px-4 text-sm">Download Report</button>
                    <button className="btn-primary py-2 px-4 text-sm">Add New Record</button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Soil Moisture" 
                    value="42%" 
                    icon={<Droplets className="text-blue-500" />} 
                    trend="+5%" 
                    isUp={true} 
                />
                <StatCard 
                    title="Temperature" 
                    value="28°C" 
                    icon={<Thermometer className="text-orange-500" />} 
                    trend="Normal" 
                    isUp={true} 
                />
                <StatCard 
                    title="Expected Yield" 
                    value="12.4 Tons" 
                    icon={<TrendingUp className="text-green-500" />} 
                    trend="+12%" 
                    isUp={true} 
                />
                <StatCard 
                    title="Active Alerts" 
                    value="2" 
                    icon={<AlertCircle className="text-red-500" />} 
                    trend="-1" 
                    isUp={false} 
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <div className="lg:col-span-2 glass-card p-8">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold text-earth-900">Yield Performance</h3>
                        <select className="bg-earth-50 border-none rounded-lg text-sm px-3 py-1.5 focus:ring-1 focus:ring-primary-500">
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorYield" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4d8c42" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#4d8c42" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area type="monotone" dataKey="yield" stroke="#4d8c42" strokeWidth={3} fillOpacity={1} fill="url(#colorYield)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Side Info */}
                <div className="space-y-8">
                    {/* Weather Card */}
                    <div className="bg-primary-600 rounded-3xl p-8 text-white shadow-xl shadow-primary-600/20 relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-6">
                                <p className="font-medium opacity-80">Hyperlocal Weather</p>
                                <CloudSun className="w-8 h-8" />
                            </div>
                            <div className="flex items-end gap-3 mb-6">
                                <h2 className="text-5xl font-bold">24°</h2>
                                <p className="mb-2 opacity-80">Sunny</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 border-t border-white/20 pt-6">
                                <div>
                                    <p className="text-xs opacity-60 mb-1">Humidity</p>
                                    <p className="font-bold">64%</p>
                                </div>
                                <div>
                                    <p className="text-xs opacity-60 mb-1">Wind</p>
                                    <p className="font-bold">12 km/h</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* AI Insight Card */}
                    <div className="glass-card p-6 border-l-4 border-primary-500">
                        <div className="flex gap-4">
                            <div className="bg-primary-100 p-2 rounded-lg h-fit">
                                <AlertCircle className="text-primary-600 w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-earth-900 mb-1">AI Recommendation</h4>
                                <p className="text-sm text-earth-600 leading-relaxed">
                                    Next week shows high humidity. We recommend applying organic pest control to your tomato crops before Tuesday.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, icon, trend, isUp }) => (
    <div className="glass-card p-6 hover:shadow-2xl transition-all duration-300 group">
        <div className="flex items-center justify-between mb-4">
            <div className="bg-earth-50 p-3 rounded-2xl group-hover:bg-white transition-colors shadow-sm">{icon}</div>
            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${isUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {trend}
            </div>
        </div>
        <p className="text-earth-500 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-earth-950 mt-1">{value}</h3>
    </div>
);

export default DashboardOverview;
