package com.bookit.dto;

import java.time.LocalDate;
import java.time.LocalTime;

import com.bookit.entity.AppointmentStatus;

public record AppointmentResponse(
    Long id,
    String nombreCliente,
    String correoCliente,
    LocalDate fecha,
    LocalTime hora,
    AppointmentStatus estado,
    ServiceResponse servicio
) {
}
