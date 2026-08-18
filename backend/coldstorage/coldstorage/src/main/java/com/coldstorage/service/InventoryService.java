package com.coldstorage.service;

import com.coldstorage.dto.InventoryRequest;
import com.coldstorage.dto.InventoryResponse;
import com.coldstorage.dto.PredictionRequest;
import com.coldstorage.dto.PredictionResponse;
import com.coldstorage.entity.InventoryItem;
import com.coldstorage.entity.SensorData;
import com.coldstorage.repository.InventoryRepository;
import com.coldstorage.repository.SensorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InventoryService {

    @Autowired
    private InventoryRepository inventoryRepository;

    @Autowired
    private SensorRepository sensorRepository;

    @Autowired
    private AIService aiService;

    // =====================================================
    // ADD PRODUCT
    // =====================================================

    public InventoryResponse addProduct(InventoryRequest request) {

        System.out.println("\n>>>>>>>>>> ADD PRODUCT METHOD CALLED <<<<<<<<<<");

        long activeProducts = inventoryRepository.countByStatus("STORED");

        if (activeProducts >= 12) {
            throw new RuntimeException("Maximum storage capacity reached.");
        }

        InventoryItem item = new InventoryItem();

        item.setProductName(request.getProductName());
        item.setQuantity(request.getQuantity());
        item.setUnit(request.getUnit());
        item.setStorageDate(request.getStorageDate());
        item.setStatus("STORED");

        SensorData sensor = sensorRepository.findTopByOrderByIdDesc().orElse(null);

        if (sensor == null) {

            System.out.println("NO SENSOR DATA FOUND!");

        } else {

            System.out.println("========= LATEST SENSOR =========");
            System.out.println("Temperature : " + sensor.getTemperature());
            System.out.println("Humidity    : " + sensor.getHumidity());
            System.out.println("Door Status : " + sensor.getDoorStatus());
            System.out.println("================================");

            item.setTemperature(sensor.getTemperature());
            item.setHumidity(sensor.getHumidity());
            item.setDoorStatus(sensor.getDoorStatus());

        }

        InventoryItem savedItem = inventoryRepository.save(item);

        System.out.println("Inventory saved.");
        System.out.println("ID : " + savedItem.getId());

        updatePrediction(savedItem);

        return convert(savedItem);

    }

    // =====================================================
    // GET ALL PRODUCTS
    // =====================================================

    public List<InventoryResponse> getAllProducts() {

        return inventoryRepository.findAll()
                .stream()
                .map(this::convert)
                .collect(Collectors.toList());

    }

    // =====================================================
    // GET STORED PRODUCTS
    // =====================================================

    public List<InventoryResponse> getStoredProducts() {

        return inventoryRepository.findByStatus("STORED")
                .stream()
                .map(this::convert)
                .collect(Collectors.toList());

    }

    // =====================================================
    // DISPATCH PRODUCT
    // =====================================================

    public InventoryResponse dispatchProduct(Long id) {

        InventoryItem item = inventoryRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Product not found"));

        item.setStatus("DISPATCHED");
        item.setDispatchDate(LocalDate.now());

        inventoryRepository.save(item);

        return convert(item);

    }

    // =====================================================
    // AI PREDICTION
    // =====================================================

    public void updatePrediction(InventoryItem item) {

        System.out.println("\n========== AI PREDICTION ==========");

        PredictionRequest request = new PredictionRequest();

        request.setProductName(item.getProductName());
        request.setTemperature(item.getTemperature());
        request.setHumidity(item.getHumidity());
        request.setDoorStatus(item.getDoorStatus());

        long daysStored = ChronoUnit.DAYS.between(
                item.getStorageDate(),
                LocalDate.now()
        );

        request.setDaysStored((int) daysStored);

        System.out.println("Sending to AI...");
        System.out.println("Product     : " + request.getProductName());
        System.out.println("Temperature : " + request.getTemperature());
        System.out.println("Humidity    : " + request.getHumidity());
        System.out.println("Door        : " + request.getDoorStatus());
        System.out.println("Days Stored : " + request.getDaysStored());

        PredictionResponse response = aiService.predict(request);

        if (response == null) {

            System.out.println("AI RETURNED NULL");
            return;

        }

        System.out.println("AI RESPONSE RECEIVED");
        System.out.println("Risk        : " + response.getSpoilageRisk());
        System.out.println("Risk Level  : " + response.getRiskLevel());
        System.out.println("Shelf Life  : " + response.getRemainingShelfLife());
        System.out.println("Recommendation : " + response.getRecommendations());

        item.setSpoilageRisk(response.getSpoilageRisk());
        item.setRiskLevel(response.getRiskLevel());
        item.setRemainingShelfLife(response.getRemainingShelfLife());

        if (response.getRecommendations() != null) {

            item.setRecommendation(
                    String.join(", ", response.getRecommendations())
            );

        }

        inventoryRepository.save(item);

        System.out.println("Prediction saved to database.");
        System.out.println("==================================");

    }

    // =====================================================
    // DTO CONVERTER
    // =====================================================

    private InventoryResponse convert(InventoryItem item) {

        InventoryResponse response = new InventoryResponse();

        response.setId(item.getId());
        response.setProductName(item.getProductName());
        response.setQuantity(item.getQuantity());
        response.setUnit(item.getUnit());
        response.setStorageDate(item.getStorageDate());
        response.setDispatchDate(item.getDispatchDate());
        response.setStatus(item.getStatus());

        response.setTemperature(item.getTemperature());
        response.setHumidity(item.getHumidity());
        response.setDoorStatus(item.getDoorStatus());

        response.setSpoilageRisk(item.getSpoilageRisk());
        response.setRiskLevel(item.getRiskLevel());
        response.setRemainingShelfLife(item.getRemainingShelfLife());
        response.setRecommendation(item.getRecommendation());

        return response;

    }

}