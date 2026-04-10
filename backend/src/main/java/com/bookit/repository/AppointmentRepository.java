package com.bookit.repository;

import java.util.List;

import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import com.bookit.entity.Appointment;
import com.bookit.entity.AppointmentStatus;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    @Override
    @EntityGraph(attributePaths = "servicio")
    List<Appointment> findAll();

    @EntityGraph(attributePaths = "servicio")
    List<Appointment> findByEstado(AppointmentStatus estado);
}
