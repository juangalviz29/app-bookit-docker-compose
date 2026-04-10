package com.bookit.dto;

import com.bookit.entity.AppointmentStatus;

import jakarta.validation.constraints.NotNull;

public record AppointmentStatusUpdateRequest(
    @NotNull(message = "El estado es obligatorio")
    AppointmentStatus estado
) {
}
