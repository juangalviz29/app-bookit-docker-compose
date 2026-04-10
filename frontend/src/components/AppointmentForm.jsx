import { useState } from "react";

const initialFormState = {
  nombreCliente: "",
  correoCliente: "",
  fecha: "",
  hora: "",
  servicioId: "",
};

const timeOptions = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
];

function AppointmentForm({ services, onSubmit, submitting }) {
  const [formData, setFormData] = useState(initialFormState);

  const today = new Date().toISOString().split("T")[0];

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.nombreCliente ||
      !formData.correoCliente ||
      !formData.fecha ||
      !formData.hora ||
      !formData.servicioId
    ) {
      alert("Completa todos los campos del formulario.");
      return;
    }

    await onSubmit({
      ...formData,
      servicioId: Number(formData.servicioId),
    });

    setFormData(initialFormState);
  }

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <div className="form-intro-card">
        <span className="form-intro-card__tag">Reserva premium</span>
        <p>
          Selecciona el servicio, elige un horario disponible y deja los datos del cliente para confirmar la visita.
        </p>
      </div>

      <label className="form-field">
        <span className="form-label">Nombre del cliente</span>
        <input
          name="nombreCliente"
          type="text"
          value={formData.nombreCliente}
          onChange={handleChange}
          placeholder="Ej. Juan Perez"
        />
      </label>

      <label className="form-field">
        <span className="form-label">Correo del cliente</span>
        <input
          name="correoCliente"
          type="email"
          value={formData.correoCliente}
          onChange={handleChange}
          placeholder="ana@email.com"
        />
      </label>

      <div className="form-row">
        <label className="form-field">
          <span className="form-label">Fecha</span>
          <input
            name="fecha"
            type="date"
            min={today}
            value={formData.fecha}
            onChange={handleChange}
          />
        </label>

        <label className="form-field">
          <span className="form-label">Horario</span>
          <select
            name="hora"
            value={formData.hora}
            onChange={handleChange}
          >
            <option value="">Selecciona un horario</option>
            {timeOptions.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="form-field">
        <span className="form-label">Servicio</span>
        <select
          name="servicioId"
          value={formData.servicioId}
          onChange={handleChange}
        >
          <option value="">Selecciona un servicio</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.nombre}
            </option>
          ))}
        </select>
      </label>

      <button type="submit" disabled={submitting || services.length === 0}>
        {submitting ? "Guardando..." : "Agendar cita"}
      </button>
    </form>
  );
}

export default AppointmentForm;
