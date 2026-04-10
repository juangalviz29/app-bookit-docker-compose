package com.bookit.dto;

public record ServiceResponse(
    Long id,
    String nombre,
    String descripcion,
    Integer duracionMinutos
) {
}
