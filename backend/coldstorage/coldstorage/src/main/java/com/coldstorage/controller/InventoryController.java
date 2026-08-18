package com.coldstorage.controller;

import com.coldstorage.dto.InventoryRequest;
import com.coldstorage.dto.InventoryResponse;
import com.coldstorage.service.InventoryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@CrossOrigin(origins = "*")
public class InventoryController {

    @Autowired
    private InventoryService inventoryService;

    // ============================================
    // ADD PRODUCT
    // ============================================

    @PostMapping("/add")
    public InventoryResponse addProduct(
            @RequestBody InventoryRequest request
    ) {

        return inventoryService.addProduct(request);

    }

    // ============================================
    // GET ALL PRODUCTS
    // ============================================

    @GetMapping("/all")
    public List<InventoryResponse> getAllProducts() {

        return inventoryService.getAllProducts();

    }

    // ============================================
    // GET STORED PRODUCTS
    // ============================================

    @GetMapping("/stored")
    public List<InventoryResponse> getStoredProducts() {

        return inventoryService.getStoredProducts();

    }

    // ============================================
    // DISPATCH PRODUCT
    // ============================================

    @PutMapping("/dispatch/{id}")
    public InventoryResponse dispatchProduct(
            @PathVariable Long id
    ) {

        return inventoryService.dispatchProduct(id);

    }

}