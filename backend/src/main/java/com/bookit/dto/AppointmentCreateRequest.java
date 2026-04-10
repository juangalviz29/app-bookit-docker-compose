package com.bookit.dto;

import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record AppointmentCreateRequest(
    @NotBlank(message = "El nombre del cliente es obligatorio")
    String nombreCliente,

    @NotBlank(message = "El correo del cliente es obligatorio")
    @Email(message = "El correo del cliente debe ser valido")
    String correoCliente,

    @NotNull(message = "La fecha es obligatoria")
    @FutureOrPresent(message = "La fecha debe ser hoy o futura")
    LocalDate fecha,

    @NotNull(message = "La hora es obligatoria")
    LocalTime hora,

    @NotNull(message = "El servicio asociado es obligatorio")
    Long servicioId
) {
}
