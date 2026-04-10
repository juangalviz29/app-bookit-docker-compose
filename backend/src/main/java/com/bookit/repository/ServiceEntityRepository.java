package com.bookit.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.bookit.entity.ServiceEntity;

public interface ServiceEntityRepository extends JpaRepository<ServiceEntity, Long> {
}
