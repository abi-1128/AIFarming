import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardLayout from '../components/layout/DashboardLayout';
import DashboardOverview from '../components/dashboard/DashboardOverview';
import AiMentorChat from '../components/dashboard/AiMentorChat';
import CropPrediction from '../components/dashboard/CropPrediction';
import WeatherForecast from '../components/dashboard/WeatherForecast';
import DiseaseDetection from '../components/dashboard/DiseaseDetection';
import FarmPlanner from '../components/dashboard/FarmPlanner';
import MarketPrices from '../components/dashboard/MarketPrices';
import LearningCenter from '../components/dashboard/LearningCenter';

const Dashboard = () => {
    return (
        <DashboardLayout>
            <Routes>
                <Route index element={<DashboardOverview />} />
                <Route path="prediction" element={<CropPrediction />} />
                <Route path="weather" element={<WeatherForecast />} />
                <Route path="disease" element={<DiseaseDetection />} />
                <Route path="planner" element={<FarmPlanner />} />
                <Route path="market" element={<MarketPrices />} />
                <Route path="mentor" element={<AiMentorChat />} />
                <Route path="learning" element={<LearningCenter />} />
                {/* Add other routes as needed */}
            </Routes>
        </DashboardLayout>
    );
};

export default Dashboard;
