import React from 'react';
import { motion } from 'framer-motion';
import { 
    CloudSun, 
    CloudRain, 
    CloudLightning, 
    Sun, 
    Wind, 
    Droplets, 
    Thermometer,
    Calendar,
    ArrowRight
} from 'lucide-react';

const WeatherForecast = () => {
    const hourlyForecast = [
        { time: '14:00', temp: '28°', icon: <Sun className="text-orange-400" />, condition: 'Sunny' },
        { time: '15:00', temp: '29°', icon: <Sun className="text-orange-400" />, condition: 'Sunny' },
        { time: '16:00', temp: '27°', icon: <CloudSun className="text-yellow-500" />, condition: 'Partly Cloudy' },
        { time: '17:00', temp: '25°', icon: <CloudSun className="text-yellow-500" />, condition: 'Partly Cloudy' },
        { time: '18:00', temp: '23°', icon: <CloudSun className="text-yellow-500" />, condition: 'Mostly Cloudy' },
        { time: '19:00', temp: '21°', icon: <CloudRain className="text-blue-400" />, condition: 'Light Rain' },
    ];

    const weeklyForecast = [
        { day: 'Mon', high: '30°', low: '22°', icon: <Sun className="text-orange-400" />, rain: '5%' },
        { day: 'Tue', high: '28°', low: '21°', icon: <CloudSun className="text-yellow-500" />, rain: '15%' },
        { day: 'Wed', high: '25°', low: '20°', icon: <CloudRain className="text-blue-400" />, rain: '80%' },
        { day: 'Thu', high: '24°', low: '19°', icon: <CloudLightning className="text-purple-400" />, rain: '90%' },
        { day: 'Fri', high: '26°', low: '20°', icon: <CloudRain className="text-blue-400" />, rain: '40%' },
        { day: 'Sat', high: '29°', low: '22°', icon: <Sun className="text-orange-400" />, rain: '0%' },
        { day: 'Sun', high: '31°', low: '23°', icon: <Sun className="text-orange-400" />, rain: '0%' },
    ];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-display font-bold text-earth-950">Weather Forecast</h1>
                    <p className="text-earth-500 mt-1">Precise weather data for your specific farm coordinates.</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-xl border border-earth-100 flex items-center gap-2 shadow-sm">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-sm font-bold text-earth-700">Live Updates</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Current Weather Card */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-primary-600 rounded-[2rem] p-10 text-white shadow-2xl shadow-primary-600/20 relative overflow-hidden">
                        <div className="absolute right-[-10%] top-[-10%] w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div>
                                <div className="flex items-center gap-3 mb-4">
                                    <CloudSun className="w-10 h-10" />
                                    <span className="text-xl font-medium opacity-90">Mumbai, Maharashtra</span>
                                </div>
                                <h2 className="text-8xl font-bold mb-4 tracking-tighter">28°</h2>
                                <p className="text-2xl font-medium opacity-90 mb-8">Partly Cloudy</p>
                                <div className="flex gap-6">
                                    <WeatherStat icon={<Thermometer size={18} />} label="Feels like" value="31°" />
                                    <WeatherStat icon={<Droplets size={18} />} label="Humidity" value="64%" />
                                    <WeatherStat icon={<Wind size={18} />} label="Wind" value="12 km/h" />
                                </div>
                            </div>
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                                <h4 className="font-bold mb-6 flex items-center gap-2">
                                    <Calendar size={18} />
                                    Next 6 Hours
                                </h4>
                                <div className="space-y-6">
                                    {hourlyForecast.map((hour, idx) => (
                                        <div key={idx} className="flex items-center justify-between">
                                            <span className="text-sm opacity-80">{hour.time}</span>
                                            <div className="flex items-center gap-3">
                                                {hour.icon}
                                                <span className="font-bold">{hour.temp}</span>
                                            </div>
                                            <span className="text-xs opacity-60 w-24 text-right">{hour.condition}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Agricultural Impact Card */}
                    <div className="glass-card p-8 border-l-4 border-yellow-500">
                        <h3 className="text-xl font-bold text-earth-900 mb-4 flex items-center gap-2">
                            <Sun className="text-yellow-600" />
                            Farming Advisory
                        </h3>
                        <p className="text-earth-600 leading-relaxed">
                            Conditions are ideal for irrigation today. However, rain is expected on Wednesday and Thursday. 
                            If you're planning to apply fertilizer, we recommend waiting until Friday to prevent runoff. 
                            Humidity is rising, monitor for fungal growth in low-lying areas.
                        </p>
                    </div>
                </div>

                {/* 7-Day Forecast */}
                <div className="glass-card p-8 flex flex-col">
                    <h3 className="text-xl font-bold text-earth-900 mb-8">7-Day Forecast</h3>
                    <div className="flex-1 space-y-6">
                        {weeklyForecast.map((day, idx) => (
                            <div key={idx} className="flex items-center justify-between group cursor-default">
                                <div className="w-12">
                                    <span className="font-bold text-earth-800">{day.day}</span>
                                </div>
                                <div className="flex items-center gap-4 flex-1 justify-center">
                                    {day.icon}
                                    <div className="flex items-center gap-1 text-xs text-blue-500 font-bold w-12">
                                        <Droplets size={12} />
                                        {day.rain}
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 w-20 justify-end">
                                    <span className="font-bold text-earth-900">{day.high}</span>
                                    <span className="text-earth-400 text-sm">{day.low}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="mt-8 w-full btn-secondary py-3 text-sm flex items-center justify-center gap-2 group">
                        Full Detailed Analysis
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
};

const WeatherStat = ({ icon, label, value }) => (
    <div>
        <p className="text-xs opacity-70 mb-1 flex items-center gap-1">
            {icon}
            {label}
        </p>
        <p className="font-bold text-lg">{value}</p>
    </div>
);

export default WeatherForecast;
