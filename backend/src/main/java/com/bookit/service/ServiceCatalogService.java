package com.bookit.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.bookit.dto.ServiceResponse;
import com.bookit.entity.ServiceEntity;
import com.bookit.exception.ResourceNotFoundException;
import com.bookit.repository.ServiceEntityRepository;

@Service
public class ServiceCatalogService {

    private final ServiceEntityRepository serviceEntityRepository;
    private final ServiceMapper serviceMapper;

    public ServiceCatalogService(ServiceEntityRepository serviceEntityRepository, ServiceMapper serviceMapper) {
        this.serviceEntityRepository = serviceEntityRepository;
        this.serviceMapper = serviceMapper;
    }

    public List<ServiceResponse> getAllServices() {
        return serviceEntityRepository.findAll()
            .stream()
            .map(serviceMapper::toServiceResponse)
            .toList();
    }

    public ServiceEntity getServiceById(Long serviceId) {
        return serviceEntityRepository.findById(serviceId)
            .orElseThrow(() -> new ResourceNotFoundException("No existe un servicio con id " + serviceId));
    }
}
