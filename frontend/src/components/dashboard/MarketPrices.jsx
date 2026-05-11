import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    TrendingUp, 
    TrendingDown, 
    ArrowUpRight, 
    ArrowDownRight, 
    Search, 
    Filter, 
    MapPin,
    Calendar,
    ShoppingCart,
    ExternalLink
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
  { day: 'Mon', price: 2100 },
  { day: 'Tue', price: 2150 },
  { day: 'Wed', price: 2120 },
  { day: 'Thu', price: 2180 },
  { day: 'Fri', price: 2250 },
  { day: 'Sat', price: 2300 },
  { day: 'Sun', price: 2280 },
];

const MarketPrices = () => {
    const [selectedCrop, setSelectedCrop] = useState('Wheat');
    
    const crops = [
        { name: 'Wheat', price: '₹2,280', change: '+2.4%', trend: 'up', market: 'Mumbai APMC' },
        { name: 'Rice (Basmati)', price: '₹4,500', change: '-1.2%', trend: 'down', market: 'Delhi Azadpur' },
        { name: 'Tomato', price: '₹1,800', change: '+8.5%', trend: 'up', market: 'Nashik Market' },
        { name: 'Potato', price: '₹1,200', change: '+0.5%', trend: 'up', market: 'Agra Market' },
        { name: 'Onion', price: '₹2,100', change: '-4.2%', trend: 'down', market: 'Pimpalgaon' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-earth-950">Market Prices</h1>
                    <p className="text-earth-500 mt-1">Real-time agricultural commodity prices from nationwide markets.</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-earth-400 w-4 h-4" />
                        <input 
                            type="text" 
                            placeholder="Search crop..." 
                            className="pl-10 pr-4 py-2.5 bg-white border border-earth-100 rounded-xl text-sm focus:ring-2 focus:ring-primary-500 outline-none w-full md:w-64 shadow-sm"
                        />
                    </div>
                    <button className="bg-white p-2.5 border border-earth-100 rounded-xl text-earth-600 hover:bg-earth-50 shadow-sm transition-colors">
                        <Filter size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Price List */}
                <div className="lg:col-span-1 space-y-4">
                    <h3 className="font-bold text-earth-900 px-2 flex items-center justify-between">
                        Top Commodities
                        <span className="text-xs text-primary-600 font-bold hover:underline cursor-pointer">View All</span>
                    </h3>
                    {crops.map((crop, idx) => (
                        <button 
                            key={idx}
                            onClick={() => setSelectedCrop(crop.name)}
                            className={`w-full glass-card p-5 text-left transition-all duration-300 hover:shadow-xl border-2 ${
                                selectedCrop === crop.name ? 'border-primary-500 bg-primary-50/5' : 'border-transparent'
                            }`}
                        >
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h4 className="font-bold text-earth-900">{crop.name}</h4>
                                    <p className="text-xs text-earth-500 flex items-center gap-1 mt-1">
                                        <MapPin size={12} />
                                        {crop.market}
                                    </p>
                                </div>
                                <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                                    crop.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                }`}>
                                    {crop.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                    {crop.change}
                                </div>
                            </div>
                            <div className="flex items-end justify-between">
                                <span className="text-2xl font-display font-bold text-earth-950">{crop.price}</span>
                                <span className="text-[10px] text-earth-400 font-bold uppercase">per quintal</span>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Price Analysis & Trends */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-8">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-bold text-earth-900">{selectedCrop} Price Trend</h3>
                                <p className="text-sm text-earth-500">Weekly performance analysis</p>
                            </div>
                            <div className="bg-earth-50 p-1 rounded-lg flex gap-1">
                                <button className="px-3 py-1.5 bg-white text-xs font-bold rounded-md shadow-sm text-earth-900">7D</button>
                                <button className="px-3 py-1.5 text-xs font-bold text-earth-500 hover:text-earth-900">1M</button>
                                <button className="px-3 py-1.5 text-xs font-bold text-earth-500 hover:text-earth-900">1Y</button>
                            </div>
                        </div>

                        <div className="h-80 w-full mb-8">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={data}>
                                    <defs>
                                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#4d8c42" stopOpacity={0.3}/>
                                            <stop offset="95%" stopColor="#4d8c42" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} dy={10} />
                                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="price" stroke="#4d8c42" strokeWidth={3} fillOpacity={1} fill="url(#colorPrice)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-6 bg-earth-50 rounded-2xl">
                            <div className="space-y-1">
                                <p className="text-xs font-bold text-earth-400 uppercase">Average Price</p>
                                <p className="text-xl font-bold text-earth-900">₹2,185</p>
                            </div>
                            <div className="space-y-1 border-x border-earth-200 px-4 md:px-6">
                                <p className="text-xs font-bold text-earth-400 uppercase">Highest Price</p>
                                <p className="text-xl font-bold text-green-600">₹2,300</p>
                            </div>
                            <div className="space-y-1 pl-4 md:pl-0">
                                <p className="text-xs font-bold text-earth-400 uppercase">Market Sentiment</p>
                                <p className="text-xl font-bold text-primary-600 flex items-center gap-2">
                                    Bullish
                                    <TrendingUp size={20} />
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-earth-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
                            <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
                                <ShoppingCart size={120} />
                            </div>
                            <h4 className="text-xl font-bold mb-4">Sell to Direct Buyers</h4>
                            <p className="text-sm opacity-70 mb-6 leading-relaxed">
                                Connect with verified organic food distributors and get 15% better prices than local mandis.
                            </p>
                            <button className="bg-white text-earth-900 font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-primary-50 transition-colors">
                                Marketplace
                                <ExternalLink size={18} />
                            </button>
                        </div>
                        <div className="glass-card p-8 border-l-4 border-primary-500">
                            <h4 className="text-lg font-bold text-earth-900 mb-2">Price Alert</h4>
                            <p className="text-sm text-earth-600 mb-6">
                                Tomato prices are expected to rise further by 10-12% next week due to supply shortages.
                            </p>
                            <div className="flex gap-2">
                                <button className="btn-primary py-2 px-4 text-xs">Set My Alert</button>
                                <button className="btn-secondary py-2 px-4 text-xs">Analysis Details</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MarketPrices;
