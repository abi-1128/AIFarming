import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
    Sprout, 
    FlaskConical, 
    Droplets, 
    Thermometer, 
    Sun, 
    Wind,
    ChevronRight,
    Search,
    Info
} from 'lucide-react';

const CropPrediction = () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [formData, setFormData] = useState({
        nitrogen: '',
        phosphorus: '',
        potassium: '',
        temperature: '',
        humidity: '',
        ph: '',
        rainfall: ''
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setResult({
                crop: 'Rice',
                confidence: 94,
                bestTime: 'Early June',
                yieldEstimate: '4.5 Tons/Acre',
                requirements: [
                    'Abundant water supply',
                    'Clayey or loamy soil',
                    'Moderate temperature (20°C - 35°C)'
                ]
            });
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-3xl font-display font-bold text-earth-950">AI Crop Prediction</h1>
                <p className="text-earth-500 mt-1">Input your soil data to find the most suitable crop for your land.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Input Form */}
                <div className="glass-card p-8">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="bg-primary-100 p-2 rounded-lg">
                            <FlaskConical className="text-primary-600 w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold text-earth-900">Soil & Environmental Data</h3>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <InputField 
                                label="Nitrogen (N)" 
                                name="nitrogen" 
                                value={formData.nitrogen} 
                                onChange={handleInputChange}
                                placeholder="mg/kg"
                                icon={<Sprout size={18} />}
                            />
                            <InputField 
                                label="Phosphorus (P)" 
                                name="phosphorus" 
                                value={formData.phosphorus} 
                                onChange={handleInputChange}
                                placeholder="mg/kg"
                                icon={<Sprout size={18} />}
                            />
                            <InputField 
                                label="Potassium (K)" 
                                name="potassium" 
                                value={formData.potassium} 
                                onChange={handleInputChange}
                                placeholder="mg/kg"
                                icon={<Sprout size={18} />}
                            />
                            <InputField 
                                label="Soil pH" 
                                name="ph" 
                                value={formData.ph} 
                                onChange={handleInputChange}
                                placeholder="0 - 14"
                                icon={<FlaskConical size={18} />}
                            />
                            <InputField 
                                label="Temperature" 
                                name="temperature" 
                                value={formData.temperature} 
                                onChange={handleInputChange}
                                placeholder="°C"
                                icon={<Thermometer size={18} />}
                            />
                            <InputField 
                                label="Humidity" 
                                name="humidity" 
                                value={formData.humidity} 
                                onChange={handleInputChange}
                                placeholder="%"
                                icon={<Droplets size={18} />}
                            />
                            <InputField 
                                label="Rainfall" 
                                name="rainfall" 
                                value={formData.rainfall} 
                                onChange={handleInputChange}
                                placeholder="mm"
                                icon={<Sun size={18} />}
                            />
                        </div>

                        <button 
                            type="submit" 
                            disabled={loading}
                            className="w-full btn-primary py-4 rounded-xl flex items-center justify-center gap-2 group"
                        >
                            {loading ? (
                                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Analyze & Predict
                                    <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Result Display */}
                <div className="space-y-6">
                    {result ? (
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="glass-card overflow-hidden"
                        >
                            <div className="bg-primary-600 p-8 text-white">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md">
                                        Recommendation Found
                                    </span>
                                    <div className="bg-white/20 p-2 rounded-full backdrop-blur-md">
                                        <Sprout className="w-6 h-6" />
                                    </div>
                                </div>
                                <h2 className="text-4xl font-display font-bold mb-2">Best Crop: {result.crop}</h2>
                                <p className="opacity-80">Based on your soil profile, {result.crop} has the highest success rate.</p>
                            </div>

                            <div className="p-8 space-y-6">
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-earth-50 p-4 rounded-2xl">
                                        <p className="text-earth-500 text-xs font-bold uppercase mb-1">Confidence Score</p>
                                        <p className="text-2xl font-bold text-primary-600">{result.confidence}%</p>
                                    </div>
                                    <div className="bg-earth-50 p-4 rounded-2xl">
                                        <p className="text-earth-500 text-xs font-bold uppercase mb-1">Yield Estimate</p>
                                        <p className="text-2xl font-bold text-earth-900">{result.yieldEstimate}</p>
                                    </div>
                                </div>

                                <div>
                                    <h4 className="font-bold text-earth-900 mb-4 flex items-center gap-2">
                                        <Info size={18} className="text-primary-500" />
                                        Key Requirements
                                    </h4>
                                    <ul className="space-y-3">
                                        {result.requirements.map((req, index) => (
                                            <li key={index} className="flex items-center gap-3 text-earth-600">
                                                <div className="w-1.5 h-1.5 rounded-full bg-primary-500" />
                                                {req}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="pt-4 border-t border-earth-100">
                                    <button className="text-primary-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                                        View Detailed Cultivation Guide
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ) : (
                        <div className="glass-card p-12 flex flex-col items-center justify-center text-center h-full border-dashed border-2 border-earth-200 bg-transparent">
                            <div className="bg-earth-100 p-6 rounded-full mb-6">
                                <Search className="text-earth-400 w-12 h-12" />
                            </div>
                            <h3 className="text-xl font-bold text-earth-900 mb-2">Ready to Predict</h3>
                            <p className="text-earth-500 max-w-xs">
                                Fill in the soil data on the left to get your personalized crop recommendation.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

const InputField = ({ label, name, value, onChange, placeholder, icon }) => (
    <div className="space-y-2">
        <label className="text-sm font-bold text-earth-700 flex items-center gap-2">
            {icon}
            {label}
        </label>
        <input 
            type="number" 
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="w-full bg-earth-50 border-earth-100 rounded-xl py-3 px-4 focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            required
        />
    </div>
);

export default CropPrediction;
