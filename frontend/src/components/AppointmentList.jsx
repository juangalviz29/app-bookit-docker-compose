const statusLabels = {
  PENDING: "Pendiente",
  DONE: "Atendida",
  CANCELLED: "Cancelada",
};

function AppointmentList({
  appointments,
  loading,
  processingAppointmentId,
  onMarkAsDone,
  onCancel,
}) {
  if (loading) {
    return <p>Cargando citas...</p>;
  }

  if (appointments.length === 0) {
    return <p>No hay citas para mostrar.</p>;
  }

  return (
    <div className="appointment-list">
      {appointments.map((appointment) => {
        const isProcessing = processingAppointmentId === appointment.id;
        const canMarkDone = appointment.estado === "PENDING";
        const canCancel = appointment.estado === "PENDING";

        return (
          <article className="appointment-card" key={appointment.id}>
            <div className="appointment-card__header">
              <h3>{appointment.nombreCliente}</h3>
              <span className={`status-badge status-${appointment.estado.toLowerCase()}`}>
                {statusLabels[appointment.estado]}
              </span>
            </div>

            <div className="appointment-meta">
              <p>
                <span className="meta-label">Correo</span>
                <strong>{appointment.correoCliente}</strong>
              </p>
              <p>
                <span className="meta-label">Fecha</span>
                <strong>{appointment.fecha}</strong>
              </p>
              <p>
                <span className="meta-label">Hora</span>
                <strong>{appointment.hora}</strong>
              </p>
              <p>
                <span className="meta-label">Servicio</span>
                <strong>{appointment.servicio.nombre}</strong>
              </p>
            </div>

            {(canMarkDone || canCancel) && (
              <div className="appointment-actions">
                {canMarkDone && (
                  <button
                    type="button"
                    onClick={() => onMarkAsDone(appointment.id)}
                    disabled={isProcessing}
                  >
                    Marcar DONE
                  </button>
                )}

                {canCancel && (
                  <button
                    type="button"
                    className="button-secondary"
                    onClick={() => onCancel(appointment.id)}
                    disabled={isProcessing}
                  >
                    Cancelar
                  </button>
                )}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

export default AppointmentList;
