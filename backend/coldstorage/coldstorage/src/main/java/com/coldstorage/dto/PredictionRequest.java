package com.coldstorage.dto;

public class PredictionRequest {

    private String productName;
    private Double temperature;
    private Double humidity;
    private String doorStatus;
    private Integer daysStored;

    public PredictionRequest() {
    }

    public String getProductName() {
        return productName;
    }

    public void setProductName(String productName) {
        this.productName = productName;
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

    public Integer getDaysStored() {
        return daysStored;
    }

    public void setDaysStored(Integer daysStored) {
        this.daysStored = daysStored;
    }
}