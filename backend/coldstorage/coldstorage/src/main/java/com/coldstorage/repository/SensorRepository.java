package com.coldstorage.repository;

import com.coldstorage.entity.SensorData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SensorRepository extends JpaRepository<SensorData, Long> {

    Optional<SensorData> findTopByOrderByIdDesc();

}