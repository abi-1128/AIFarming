import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Calendar, 
    Plus, 
    ChevronLeft, 
    ChevronRight, 
    Clock, 
    MapPin, 
    MoreVertical,
    CheckCircle2,
    Circle,
    Filter
} from 'lucide-react';

const FarmPlanner = () => {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Apply Fertilizer', crop: 'Tomato', time: '08:00 AM', status: 'completed', type: 'Maintenance' },
        { id: 2, title: 'Check Soil Moisture', crop: 'Potato', time: '10:30 AM', status: 'pending', type: 'Monitoring' },
        { id: 3, title: 'Harvesting', crop: 'Wheat', time: '02:00 PM', status: 'pending', type: 'Harvest' },
        { id: 4, title: 'Pest Control', crop: 'Rice', time: 'Tomorrow', status: 'pending', type: 'Protection' },
    ]);

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const currentDay = 11;
    const currentMonth = "May 2026";

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-display font-bold text-earth-950">Farm Planner</h1>
                    <p className="text-earth-500 mt-1">Schedule and track your daily farming activities.</p>
                </div>
                <button className="btn-primary px-6 py-3 flex items-center gap-2 rounded-2xl shadow-lg shadow-primary-600/20">
                    <Plus size={20} />
                    New Task
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Calendar Side */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="glass-card p-6">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="font-bold text-earth-900">{currentMonth}</h3>
                            <div className="flex gap-2">
                                <button className="p-1.5 hover:bg-earth-50 rounded-lg text-earth-400">
                                    <ChevronLeft size={20} />
                                </button>
                                <button className="p-1.5 hover:bg-earth-50 rounded-lg text-earth-400">
                                    <ChevronRight size={20} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-7 mb-4">
                            {days.map(day => (
                                <span key={day} className="text-center text-xs font-bold text-earth-400 uppercase">
                                    {day}
                                </span>
                            ))}
                        </div>

                        <div className="grid grid-cols-7 gap-1">
                            {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                                <button 
                                    key={day}
                                    className={`aspect-square flex items-center justify-center rounded-xl text-sm font-medium transition-all ${
                                        day === currentDay 
                                            ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/30' 
                                            : 'text-earth-600 hover:bg-earth-50'
                                    }`}
                                >
                                    {day}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-primary-50 border border-primary-100 rounded-[2rem] p-8">
                        <h4 className="font-bold text-primary-900 mb-2">Planner Insight</h4>
                        <p className="text-sm text-primary-700 leading-relaxed">
                            You have 3 tasks pending for today. Based on the weather forecast, we suggest moving "Harvesting" to earlier in the morning.
                        </p>
                    </div>
                </div>

                {/* Tasks List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-earth-900 flex items-center gap-2">
                            Tasks for Today
                            <span className="bg-earth-100 text-earth-600 text-xs px-2 py-0.5 rounded-full">
                                {tasks.filter(t => t.status === 'pending').length}
                            </span>
                        </h3>
                        <button className="text-earth-400 hover:text-earth-900 flex items-center gap-2 text-sm font-medium">
                            <Filter size={16} />
                            Filter
                        </button>
                    </div>

                    <div className="space-y-4">
                        {tasks.map((task) => (
                            <motion.div 
                                key={task.id}
                                layout
                                className={`glass-card p-6 group transition-all duration-300 hover:shadow-xl ${
                                    task.status === 'completed' ? 'opacity-60' : ''
                                }`}
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <button className={`p-1 rounded-full transition-colors ${
                                            task.status === 'completed' ? 'text-primary-600' : 'text-earth-300 group-hover:text-primary-400'
                                        }`}>
                                            {task.status === 'completed' ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                                        </button>
                                        <div>
                                            <h4 className={`font-bold text-lg ${
                                                task.status === 'completed' ? 'text-earth-400 line-through' : 'text-earth-900'
                                            }`}>
                                                {task.title}
                                            </h4>
                                            <div className="flex items-center gap-4 mt-1">
                                                <span className="flex items-center gap-1.5 text-xs text-earth-500">
                                                    <Clock size={14} />
                                                    {task.time}
                                                </span>
                                                <span className="flex items-center gap-1.5 text-xs text-earth-500">
                                                    <MapPin size={14} />
                                                    {task.crop} Field
                                                </span>
                                                <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                                                    task.type === 'Maintenance' ? 'bg-blue-100 text-blue-600' :
                                                    task.type === 'Harvest' ? 'bg-orange-100 text-orange-600' :
                                                    task.type === 'Protection' ? 'bg-red-100 text-red-600' :
                                                    'bg-purple-100 text-purple-600'
                                                }`}>
                                                    {task.type}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <button className="p-2 text-earth-300 hover:text-earth-600 rounded-lg">
                                        <MoreVertical size={20} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <button className="w-full py-4 border-2 border-dashed border-earth-200 rounded-2xl text-earth-400 font-bold hover:border-primary-400 hover:text-primary-600 transition-all">
                        View All Scheduled Tasks
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FarmPlanner;
