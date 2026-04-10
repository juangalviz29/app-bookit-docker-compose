package com.bookit.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.bookit.dto.ServiceResponse;
import com.bookit.service.ServiceCatalogService;

@RestController
public class ServiceController {

    private final ServiceCatalogService serviceCatalogService;

    public ServiceController(ServiceCatalogService serviceCatalogService) {
        this.serviceCatalogService = serviceCatalogService;
    }

    @GetMapping("/services")
    public List<ServiceResponse> getServices() {
        return serviceCatalogService.getAllServices();
    }
}
