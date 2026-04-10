package com.bookit.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.bookit.dto.AppointmentCreateRequest;
import com.bookit.dto.AppointmentResponse;
import com.bookit.entity.Appointment;
import com.bookit.entity.AppointmentStatus;
import com.bookit.entity.ServiceEntity;
import com.bookit.exception.BusinessRuleException;
import com.bookit.exception.ResourceNotFoundException;
import com.bookit.repository.AppointmentRepository;

@Service
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final ServiceCatalogService serviceCatalogService;
    private final ServiceMapper serviceMapper;

    public AppointmentService(
        AppointmentRepository appointmentRepository,
        ServiceCatalogService serviceCatalogService,
        ServiceMapper serviceMapper
    ) {
        this.appointmentRepository = appointmentRepository;
        this.serviceCatalogService = serviceCatalogService;
        this.serviceMapper = serviceMapper;
    }

    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAppointments(AppointmentStatus estado) {
        List<Appointment> appointments = estado == null
            ? appointmentRepository.findAll()
            : appointmentRepository.findByEstado(estado);

        return appointments.stream()
            .map(serviceMapper::toAppointmentResponse)
            .toList();
    }

    @Transactional
    public AppointmentResponse createAppointment(AppointmentCreateRequest request) {
        ServiceEntity serviceEntity = serviceCatalogService.getServiceById(request.servicioId());

        Appointment appointment = new Appointment();
        appointment.setNombreCliente(request.nombreCliente().trim());
        appointment.setCorreoCliente(request.correoCliente().trim().toLowerCase());
        appointment.setFecha(request.fecha());
        appointment.setHora(request.hora());
        appointment.setEstado(AppointmentStatus.PENDING);
        appointment.setServicio(serviceEntity);

        Appointment savedAppointment = appointmentRepository.save(appointment);
        return serviceMapper.toAppointmentResponse(savedAppointment);
    }

    @Transactional
    public AppointmentResponse updateStatus(Long appointmentId, AppointmentStatus nuevoEstado) {
        Appointment appointment = getAppointmentEntity(appointmentId);
        AppointmentStatus estadoActual = appointment.getEstado();

        if (nuevoEstado == AppointmentStatus.DONE && estadoActual == AppointmentStatus.CANCELLED) {
            throw new BusinessRuleException("Una cita CANCELLED no puede pasar a DONE");
        }

        if (nuevoEstado == AppointmentStatus.CANCELLED && estadoActual == AppointmentStatus.DONE) {
            throw new BusinessRuleException("Una cita DONE no puede cancelarse");
        }

        appointment.setEstado(nuevoEstado);
        return serviceMapper.toAppointmentResponse(appointmentRepository.save(appointment));
    }

    @Transactional
    public void deleteAppointment(Long appointmentId) {
        Appointment appointment = getAppointmentEntity(appointmentId);

        if (appointment.getEstado() == AppointmentStatus.DONE) {
            throw new BusinessRuleException("Una cita DONE no puede cancelarse");
        }

        if (appointment.getEstado() == AppointmentStatus.CANCELLED) {
            return;
        }

        appointment.setEstado(AppointmentStatus.CANCELLED);
        appointmentRepository.save(appointment);
    }

    private Appointment getAppointmentEntity(Long appointmentId) {
        return appointmentRepository.findById(appointmentId)
            .orElseThrow(() -> new ResourceNotFoundException("No existe una cita con id " + appointmentId));
    }
}
