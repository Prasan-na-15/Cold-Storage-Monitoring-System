package com.coldstorage.dto;

import java.time.LocalDate;

public class InventoryResponse {

    private Long id;

    private String productName;

    private Double quantity;

    private String unit;

    private LocalDate storageDate;

    private LocalDate dispatchDate;

    private String status;

    // -----------------------
    // Sensor Data
    // -----------------------

    private Double temperature;

    private Double humidity;

    private String doorStatus;

    // -----------------------
    // AI Prediction
    // -----------------------

    private Integer spoilageRisk;

    private String riskLevel;

    private Integer remainingShelfLife;

    private String recommendation;

    public InventoryResponse() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
    }

    public Double getQuantity() {
        return quantity;
    }

    public void setQuantity(Double quantity) {
        this.quantity = quantity;
    }

    public String getUnit() {
        return unit;
    }

    public void setUnit(String unit) {
        this.unit = unit;
    }

    public LocalDate getStorageDate() {
        return storageDate;
    }

    public void setStorageDate(LocalDate storageDate) {
        this.storageDate = storageDate;
    }

    public LocalDate getDispatchDate() {
        return dispatchDate;
    }

    public void setDispatchDate(LocalDate dispatchDate) {
        this.dispatchDate = dispatchDate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Double getTemperature() {
        return temperature;
    }

    public void setTemperature(Double temperature) {
        this.temperature = temperature;
    }

    public Double getHumidity() {
        return humidity;
    }

    public void setHumidity(Double humidity) {
        this.humidity = humidity;
    }

    public String getDoorStatus() {
        return doorStatus;
    }

    public void setDoorStatus(String doorStatus) {
        this.doorStatus = doorStatus;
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

    public String getRecommendation() {
        return recommendation;
    }

    public void setRecommendation(String recommendation) {
        this.recommendation = recommendation;
    }
}