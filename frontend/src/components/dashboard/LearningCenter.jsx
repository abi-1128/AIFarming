import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Library, 
    BookOpen, 
    PlayCircle, 
    Download, 
    Search, 
    Filter,
    Clock,
    Star,
    Award,
    ChevronRight,
    Flame
} from 'lucide-react';

const LearningCenter = () => {
    const [activeTab, setActiveTab] = useState('All');

    const courses = [
        {
            title: 'Precision Farming Basics',
            type: 'Course',
            duration: '2.5 Hours',
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=600',
            level: 'Beginner',
            isNew: true
        },
        {
            title: 'Organic Pest Management',
            type: 'Video',
            duration: '45 Mins',
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=600',
            level: 'Intermediate',
            isNew: false
        },
        {
            title: 'Hydroponic Systems setup',
            type: 'E-Book',
            duration: '120 Pages',
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=600',
            level: 'Advanced',
            isNew: false
        }
    ];

    const categories = ['All', 'Crops', 'Soil', 'Livestock', 'Tech', 'Marketing'];

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-display font-bold text-earth-950">Learning Center</h1>
                    <p className="text-earth-500 mt-1">Boost your farming knowledge with our curated resources.</p>
                </div>
                <div className="flex gap-4 p-1 bg-earth-100 rounded-2xl">
                    {['Browse', 'My Courses', 'Saved'].map((tab) => (
                        <button 
                            key={tab}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                                tab === 'Browse' ? 'bg-white text-earth-900 shadow-sm' : 'text-earth-500 hover:text-earth-700'
                            }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Featured Section */}
            <div className="relative rounded-[2.5rem] overflow-hidden group">
                <img 
                    src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1600" 
                    alt="Featured"
                    className="w-full h-[400px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-earth-950/90 via-earth-950/40 to-transparent flex items-center p-12">
                    <div className="max-w-xl text-white">
                        <div className="flex items-center gap-2 mb-4 bg-primary-600/30 backdrop-blur-md w-fit px-3 py-1 rounded-full border border-primary-500/30">
                            <Flame size={16} className="text-primary-400" />
                            <span className="text-xs font-bold uppercase tracking-wider">Trending Topic</span>
                        </div>
                        <h2 className="text-5xl font-display font-bold mb-6 leading-tight">Mastering Sustainable Irrigation Techniques</h2>
                        <p className="text-lg opacity-80 mb-8 leading-relaxed">
                            Learn how to reduce water consumption by up to 40% while increasing your crop yield using smart sensors.
                        </p>
                        <div className="flex gap-4">
                            <button className="btn-primary py-4 px-8 rounded-2xl flex items-center gap-2 text-lg">
                                Start Learning
                                <PlayCircle size={22} />
                            </button>
                            <button className="bg-white/10 backdrop-blur-md border border-white/20 py-4 px-8 rounded-2xl font-bold flex items-center gap-2 hover:bg-white/20 transition-colors">
                                <BookOpen size={20} />
                                View Syllabus
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Filters */}
                <div className="space-y-8">
                    <div className="glass-card p-6">
                        <h3 className="font-bold text-earth-900 mb-6">Categories</h3>
                        <div className="space-y-2">
                            {categories.map((cat) => (
                                <button 
                                    key={cat}
                                    onClick={() => setActiveTab(cat)}
                                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all ${
                                        activeTab === cat 
                                            ? 'bg-primary-50 text-primary-700 font-bold shadow-sm' 
                                            : 'text-earth-500 hover:bg-earth-50 hover:text-earth-900'
                                    }`}
                                >
                                    {cat}
                                    <ChevronRight size={16} className={activeTab === cat ? 'opacity-100' : 'opacity-0'} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-earth-900 rounded-[2rem] p-8 text-white">
                        <Award className="text-primary-400 w-12 h-12 mb-6" />
                        <h4 className="text-xl font-bold mb-2">Get Certified</h4>
                        <p className="text-sm opacity-60 mb-6 leading-relaxed">
                            Complete our pro tracks to earn verified certificates recognized by ag-tech firms.
                        </p>
                        <button className="w-full btn-primary py-3 rounded-xl text-sm">View Certificates</button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-8">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-earth-900">Recommended for You</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-earth-400 w-4 h-4" />
                            <input 
                                type="text" 
                                placeholder="Search resources..." 
                                className="pl-10 pr-4 py-2 bg-earth-50 border-none rounded-xl text-sm focus:ring-1 focus:ring-primary-500 w-64 outline-none"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {courses.map((course, idx) => (
                            <motion.div 
                                key={idx}
                                whileHover={{ y: -10 }}
                                className="glass-card overflow-hidden group cursor-pointer"
                            >
                                <div className="relative h-48">
                                    <img src={course.image} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    {course.isNew && (
                                        <span className="absolute top-4 left-4 bg-primary-600 text-white text-[10px] font-black uppercase px-2 py-1 rounded-md shadow-lg">New</span>
                                    )}
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <div className="bg-white/90 p-3 rounded-full text-primary-600 shadow-xl">
                                            {course.type === 'Video' ? <PlayCircle size={24} /> : <BookOpen size={24} />}
                                        </div>
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-[10px] font-black uppercase tracking-wider text-primary-600 bg-primary-50 px-2 py-1 rounded">
                                            {course.type}
                                        </span>
                                        <div className="flex items-center gap-1 text-sm font-bold text-yellow-600">
                                            <Star size={14} className="fill-yellow-600" />
                                            {course.rating}
                                        </div>
                                    </div>
                                    <h4 className="font-bold text-earth-900 mb-4 group-hover:text-primary-700 transition-colors">{course.title}</h4>
                                    <div className="flex items-center justify-between pt-4 border-t border-earth-50">
                                        <div className="flex items-center gap-3">
                                            <span className="flex items-center gap-1.5 text-xs text-earth-400">
                                                <Clock size={14} />
                                                {course.duration}
                                            </span>
                                            <span className="text-xs text-earth-400">•</span>
                                            <span className="text-xs text-earth-400 font-medium">{course.level}</span>
                                        </div>
                                        <button className="p-2 text-earth-300 hover:text-primary-600 transition-colors">
                                            <Download size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <button className="w-full py-4 bg-earth-50 rounded-2xl text-earth-500 font-bold hover:bg-earth-100 hover:text-earth-900 transition-all">
                        Load More Resources
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LearningCenter;
