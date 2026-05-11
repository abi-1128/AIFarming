package com.aifarm.mentor.service;

import org.springframework.stereotype.Service;

@Service
public class AiService {
    
    public String getCropRecommendation(String soilType, String region, Double budget) {
        // This will be replaced with actual AI API call (Gemini/OpenAI)
        return "Based on your soil type (" + soilType + ") and region (" + region + "), we recommend planting Wheat or Mustard this season. Estimated yield increase: 15%.";
    }

    public String getDiseaseDiagnosis(String imageUrl) {
        return "Analysis of " + imageUrl + ": Possible Leaf Rust detected. Recommendation: Apply Fungicide X and ensure proper irrigation.";
    }

    public String getChatbotResponse(String message) {
        return "I am your AI Farming Mentor. You asked: " + message + ". For best results, ensure your soil pH is between 6.0 and 7.5.";
    }
}
