package com.coldstorage.controller;

import com.coldstorage.dto.PredictionRequest;
import com.coldstorage.dto.PredictionResponse;
import com.coldstorage.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/prediction")
@CrossOrigin(origins = "*")
public class PredictionController {

    @Autowired
    private AIService aiService;

    // -------------------------
    // Predict Spoilage Risk
    // -------------------------
    @PostMapping
    public PredictionResponse predict(
            @RequestBody PredictionRequest request
    ) {

        return aiService.predict(request);

    }

}