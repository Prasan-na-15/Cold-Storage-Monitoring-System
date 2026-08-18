package com.coldstorage.service;

import com.coldstorage.dto.SensorRequest;
import com.coldstorage.dto.SensorResponse;
import com.coldstorage.entity.SensorData;
import com.coldstorage.repository.SensorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SensorService {

    @Autowired
    private SensorRepository sensorRepository;

    // -----------------------------
    // Update Sensor Values
    // -----------------------------
    public SensorResponse updateSensorData(SensorRequest request) {

        SensorData sensor;

        List<SensorData> list = sensorRepository.findAll();

        if (list.isEmpty()) {

            sensor = new SensorData();

        } else {

            sensor = list.get(0);

        }

        sensor.setTemperature(request.getTemperature());
        sensor.setHumidity(request.getHumidity());
        sensor.setDoorStatus(request.getDoorStatus());
        sensor.setLastUpdated(LocalDateTime.now());

        sensorRepository.save(sensor);

        return convert(sensor);

    }

    // -----------------------------
    // Get Current Sensor Data
    // -----------------------------
    public SensorResponse getCurrentSensorData() {

        List<SensorData> list = sensorRepository.findAll();

        if (list.isEmpty()) {

            SensorData sensor = new SensorData();

            sensor.setTemperature(0.0);
            sensor.setHumidity(0.0);
            sensor.setDoorStatus("CLOSED");
            sensor.setLastUpdated(LocalDateTime.now());

            sensorRepository.save(sensor);

            return convert(sensor);

        }

        return convert(list.get(0));

    }

    // -----------------------------
    // DTO Converter
    // -----------------------------
    private SensorResponse convert(SensorData sensor) {

        SensorResponse response = new SensorResponse();

        response.setTemperature(sensor.getTemperature());
        response.setHumidity(sensor.getHumidity());
        response.setDoorStatus(sensor.getDoorStatus());
        response.setLastUpdated(sensor.getLastUpdated());

        return response;

    }

}