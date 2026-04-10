package com.bookit.service;

import org.springframework.stereotype.Component;

import com.bookit.dto.AppointmentResponse;
import com.bookit.dto.ServiceResponse;
import com.bookit.entity.Appointment;
import com.bookit.entity.ServiceEntity;

@Component
public class ServiceMapper {

    public ServiceResponse toServiceResponse(ServiceEntity serviceEntity) {
        return new ServiceResponse(
            serviceEntity.getId(),
            serviceEntity.getNombre(),
            serviceEntity.getDescripcion(),
            serviceEntity.getDuracionMinutos()
        );
    }

    public AppointmentResponse toAppointmentResponse(Appointment appointment) {
        return new AppointmentResponse(
            appointment.getId(),
            appointment.getNombreCliente(),
            appointment.getCorreoCliente(),
            appointment.getFecha(),
            appointment.getHora(),
            appointment.getEstado(),
            toServiceResponse(appointment.getServicio())
        );
    }
}
