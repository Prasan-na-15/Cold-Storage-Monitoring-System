package com.coldstorage.controller;

import com.coldstorage.dto.SensorRequest;
import com.coldstorage.dto.SensorResponse;
import com.coldstorage.service.SensorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/sensor")
@CrossOrigin(origins = "*")
public class SensorController {

    @Autowired
    private SensorService sensorService;

    // -------------------------
    // Update Sensor Data
    // -------------------------
    @PostMapping("/update")
    public SensorResponse updateSensorData(
            @RequestBody SensorRequest request
    ) {

        return sensorService.updateSensorData(request);

    }

    // -------------------------
    // Get Current Sensor Data
    // -------------------------
    @GetMapping
    public SensorResponse getCurrentSensorData() {

        return sensorService.getCurrentSensorData();

    }

}