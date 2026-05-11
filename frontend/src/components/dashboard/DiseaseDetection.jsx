import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Upload, 
    Camera, 
    X, 
    CheckCircle2, 
    AlertTriangle, 
    ShieldAlert,
    ChevronRight,
    Search,
    FileText,
    Zap
} from 'lucide-react';

const DiseaseDetection = () => {
    const [image, setImage] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState(null);
    const fileInputRef = useRef(null);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setImage(event.target.result);
                setResult(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const analyzeImage = () => {
        setIsAnalyzing(true);
        // Simulate AI analysis
        setTimeout(() => {
            setResult({
                disease: 'Late Blight',
                crop: 'Potato',
                confidence: 98.4,
                severity: 'High',
                description: 'Late blight is caused by the oomycete Phytophthora infestans. It is a serious disease that can destroy entire fields within days if left untreated.',
                recommendations: [
                    'Remove and destroy infected plants immediately.',
                    'Apply fungicides containing chlorothalonil or copper.',
                    'Improve air circulation between plants.',
                    'Avoid overhead irrigation to keep foliage dry.'
                ]
            });
            setIsAnalyzing(false);
        }, 2500);
    };

    const reset = () => {
        setImage(null);
        setResult(null);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-display font-bold text-earth-950">Disease Detection</h1>
                    <p className="text-earth-500 mt-1">Upload a photo of your crop to identify diseases and get treatment advice.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Upload Section */}
                <div className="space-y-6">
                    <div 
                        className={`glass-card p-12 flex flex-col items-center justify-center text-center relative border-2 border-dashed transition-all duration-300 ${
                            image ? 'border-primary-500 bg-primary-50/10' : 'border-earth-200 hover:border-primary-400'
                        }`}
                    >
                        {image ? (
                            <div className="relative w-full aspect-video rounded-2xl overflow-hidden group">
                                <img src={image} alt="Upload" className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                    <button onClick={reset} className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/40 transition-all">
                                        <X size={24} />
                                    </button>
                                </div>
                                {isAnalyzing && (
                                    <div className="absolute inset-0 bg-primary-900/40 backdrop-blur-[2px] flex flex-col items-center justify-center text-white">
                                        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4" />
                                        <p className="font-bold animate-pulse">Analyzing Crop Health...</p>
                                        <div className="absolute left-0 right-0 h-1 bg-white/20 top-0 overflow-hidden">
                                            <motion.div 
                                                className="h-full bg-primary-400"
                                                initial={{ width: "0%" }}
                                                animate={{ width: "100%" }}
                                                transition={{ duration: 2.5, ease: "linear" }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <div className="bg-earth-50 p-6 rounded-full mb-6">
                                    <Camera className="text-earth-400 w-12 h-12" />
                                </div>
                                <h3 className="text-xl font-bold text-earth-900 mb-2">Upload Crop Image</h3>
                                <p className="text-earth-500 max-w-xs mb-8">
                                    Take a clear photo of the affected leaf or fruit for the best results.
                                </p>
                                <button 
                                    onClick={() => fileInputRef.current.click()}
                                    className="btn-primary px-8 py-4 flex items-center gap-2"
                                >
                                    <Upload size={20} />
                                    Choose Photo
                                </button>
                                <input 
                                    type="file" 
                                    ref={fileInputRef}
                                    onChange={handleImageUpload}
                                    className="hidden"
                                    accept="image/*"
                                />
                            </>
                        )}
                    </div>

                    {image && !isAnalyzing && !result && (
                        <button 
                            onClick={analyzeImage}
                            className="w-full btn-primary py-5 rounded-2xl flex items-center justify-center gap-3 text-lg font-bold shadow-xl shadow-primary-600/20"
                        >
                            <Zap className="fill-white" />
                            Run AI Diagnosis
                        </button>
                    )}

                    {/* Guidelines Card */}
                    <div className="bg-earth-900 rounded-3xl p-8 text-white">
                        <h4 className="font-bold mb-4 flex items-center gap-2">
                            <CheckCircle2 size={18} className="text-primary-400" />
                            For Best Results:
                        </h4>
                        <ul className="space-y-3 text-sm opacity-80">
                            <li className="flex items-start gap-2">
                                <div className="mt-1.5 w-1 h-1 rounded-full bg-primary-400 shrink-0" />
                                Ensure good lighting without harsh shadows.
                            </li>
                            <li className="flex items-start gap-2">
                                <div className="mt-1.5 w-1 h-1 rounded-full bg-primary-400 shrink-0" />
                                Focus on the symptomatic area (leaf, stem, or fruit).
                            </li>
                            <li className="flex items-start gap-2">
                                <div className="mt-1.5 w-1 h-1 rounded-full bg-primary-400 shrink-0" />
                                Keep the camera stable to avoid blurring.
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Result Section */}
                <div className="space-y-6">
                    <AnimatePresence mode="wait">
                        {result ? (
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="glass-card overflow-hidden">
                                    <div className={`p-8 flex items-center justify-between ${
                                        result.severity === 'High' ? 'bg-red-500' : 'bg-yellow-500'
                                    } text-white`}>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <AlertTriangle size={18} />
                                                <span className="text-xs font-bold uppercase tracking-wider opacity-80">Disease Detected</span>
                                            </div>
                                            <h2 className="text-3xl font-display font-bold">{result.disease}</h2>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs opacity-80 font-bold uppercase mb-1">Confidence</p>
                                            <p className="text-2xl font-bold">{result.confidence}%</p>
                                        </div>
                                    </div>

                                    <div className="p-8 space-y-8">
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <h4 className="font-bold text-earth-900">General Overview</h4>
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                    result.severity === 'High' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'
                                                }`}>
                                                    {result.severity} Severity
                                                </span>
                                            </div>
                                            <p className="text-earth-600 leading-relaxed italic border-l-2 border-earth-100 pl-4">
                                                "{result.description}"
                                            </p>
                                        </div>

                                        <div className="space-y-4">
                                            <h4 className="font-bold text-earth-900 flex items-center gap-2">
                                                <ShieldAlert size={18} className="text-primary-500" />
                                                Immediate Actions
                                            </h4>
                                            <div className="grid grid-cols-1 gap-3">
                                                {result.recommendations.map((rec, idx) => (
                                                    <div key={idx} className="bg-earth-50 p-4 rounded-xl flex items-start gap-3 border border-earth-100/50">
                                                        <div className="bg-white p-1 rounded-md shadow-sm mt-0.5">
                                                            <CheckCircle2 size={14} className="text-primary-600" />
                                                        </div>
                                                        <span className="text-sm text-earth-700 font-medium">{rec}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-6 border-t border-earth-100 flex gap-4">
                                            <button className="flex-1 btn-secondary py-3 text-sm flex items-center justify-center gap-2">
                                                <FileText size={16} />
                                                Save Report
                                            </button>
                                            <button className="flex-1 btn-primary py-3 text-sm flex items-center justify-center gap-2">
                                                Find Expert
                                                <ChevronRight size={16} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="glass-card p-12 flex flex-col items-center justify-center text-center h-full border-dashed border-2 border-earth-200 bg-transparent min-h-[500px]">
                                <div className="bg-earth-50 p-6 rounded-full mb-6">
                                    <Search className="text-earth-400 w-12 h-12" />
                                </div>
                                <h3 className="text-xl font-bold text-earth-900 mb-2">Awaiting Diagnosis</h3>
                                <p className="text-earth-500 max-w-xs">
                                    Results will appear here after you upload and analyze an image of your crop.
                                </p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default DiseaseDetection;
