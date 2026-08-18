package com.coldstorage.service;

import com.coldstorage.dto.PredictionRequest;
import com.coldstorage.dto.PredictionResponse;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStreamReader;

@Service
public class AIService {

    private static final String PYTHON = "python";

    private static final String SCRIPT =
            "C:\\Users\\prasa\\OneDrive\\Desktop\\Cold Storage Monitoring\\ai\\predict.py";

    public PredictionResponse predict(PredictionRequest request) {

        try {

            ProcessBuilder processBuilder = new ProcessBuilder(

                    PYTHON,

                    SCRIPT,

                    request.getProductName(),

                    String.valueOf(request.getTemperature()),

                    String.valueOf(request.getHumidity()),

                    request.getDoorStatus(),

                    String.valueOf(request.getDaysStored())

            );

            processBuilder.redirectErrorStream(true);

            Process process = processBuilder.start();

            BufferedReader reader =
                    new BufferedReader(
                            new InputStreamReader(
                                    process.getInputStream()
                            )
                    );

            StringBuilder output = new StringBuilder();

            String line;

            while ((line = reader.readLine()) != null) {

                output.append(line);

            }

            process.waitFor();

            String json = output.toString().trim();

            System.out.println("\n========================================");
            System.out.println("PYTHON RAW OUTPUT:");
            System.out.println(json);
            System.out.println("========================================");

            if (json.isEmpty()) {

                System.out.println("Python returned EMPTY output.");

                return null;

            }

            ObjectMapper mapper = new ObjectMapper();

            PredictionResponse response =
                    mapper.readValue(
                            json,
                            PredictionResponse.class
                    );

            System.out.println("Parsed Prediction Successfully");
            System.out.println("Risk             : " + response.getSpoilageRisk());
            System.out.println("Risk Level       : " + response.getRiskLevel());
            System.out.println("Shelf Life       : " + response.getRemainingShelfLife());
            System.out.println("Recommendations  : " + response.getRecommendations());

            return response;

        }

        catch (Exception e) {

            System.out.println("\n========================================");
            System.out.println("AI SERVICE ERROR");
            e.printStackTrace();
            System.out.println("========================================");

            return null;

        }

    }

}