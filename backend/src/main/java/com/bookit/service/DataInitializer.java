package com.bookit.service;

import java.util.List;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.bookit.entity.ServiceEntity;
import com.bookit.repository.ServiceEntityRepository;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ServiceEntityRepository serviceEntityRepository;

    public DataInitializer(ServiceEntityRepository serviceEntityRepository) {
        this.serviceEntityRepository = serviceEntityRepository;
    }

    @Override
    public void run(String... args) {
        if (serviceEntityRepository.count() > 0) {
            return;
        }

        List<ServiceEntity> services = List.of(
            new ServiceEntity("Corte clasico", "Corte tradicional de barberia con perfilado y acabado limpio.", 45),
            new ServiceEntity("Corte y barba", "Servicio completo de corte, arreglo de barba y definicion de contornos.", 60),
            new ServiceEntity("Afeitado premium", "Afeitado con toalla caliente, espuma y cuidado de la piel.", 40),
            new ServiceEntity("Perfilado de barba", "Diseño y mantenimiento de barba segun tu estilo.", 30)
        );

        serviceEntityRepository.saveAll(services);
    }
}
