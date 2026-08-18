package com.coldstorage.dto;

import java.util.List;

public class PredictionResponse {

    private Integer spoilageRisk;
    private String riskLevel;
    private Integer remainingShelfLife;
    private List<String> recommendations;

    public PredictionResponse() {
    }

    public Integer getSpoilageRisk() {
        return spoilageRisk;
    }

    public void setSpoilageRisk(Integer spoilageRisk) {
        this.spoilageRisk = spoilageRisk;
    }

    public String getRiskLevel() {
        return riskLevel;
    }

    public void setRiskLevel(String riskLevel) {
        this.riskLevel = riskLevel;
    }

    public Integer getRemainingShelfLife() {
        return remainingShelfLife;
    }

    public void setRemainingShelfLife(Integer remainingShelfLife) {
        this.remainingShelfLife = remainingShelfLife;
    }

    public List<String> getRecommendations() {
        return recommendations;
    }

    public void setRecommendations(List<String> recommendations) {
        this.recommendations = recommendations;
    }
}