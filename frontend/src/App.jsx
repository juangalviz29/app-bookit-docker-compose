import { useEffect, useState } from "react";
import AppointmentForm from "./components/AppointmentForm";
import AppointmentList from "./components/AppointmentList";
import ServiceList from "./components/ServiceList";
import StatusFilter from "./components/StatusFilter";
import logoBookitBarber from "./assets/logo-bookit-barber.png.png";
import {
  cancelAppointment,
  createAppointment,
  getAppointments,
  getServices,
  updateAppointmentStatus,
} from "./services/api";

const ALL_STATUSES = "ALL";

function App() {
  const currentPath = window.location.pathname;
  const isAppointmentsPage = currentPath === "/citas";
  const [services, setServices] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState(ALL_STATUSES);
  const [loadingServices, setLoadingServices] = useState(true);
  const [loadingAppointments, setLoadingAppointments] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [processingAppointmentId, setProcessingAppointmentId] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const pendingCount = appointments.filter((appointment) => appointment.estado === "PENDING").length;
  const doneCount = appointments.filter((appointment) => appointment.estado === "DONE").length;

  useEffect(() => {
    loadServices();
  }, []);

  useEffect(() => {
    loadAppointments(selectedStatus);
  }, [selectedStatus]);

  async function loadServices() {
    try {
      setLoadingServices(true);
      const data = await getServices();
      setServices(data);
    } catch (error) {
      handleError(error, "No fue posible cargar los servicios.");
    } finally {
      setLoadingServices(false);
    }
  }

  async function loadAppointments(status) {
    try {
      setLoadingAppointments(true);
      const data = await getAppointments(status === ALL_STATUSES ? undefined : status);
      setAppointments(data);
    } catch (error) {
      handleError(error, "No fue posible cargar las citas.");
    } finally {
      setLoadingAppointments(false);
    }
  }

  async function handleCreateAppointment(formData) {
    try {
      setSubmitting(true);
      setErrorMessage("");
      await createAppointment(formData);
      await loadAppointments(selectedStatus);
      alert("Cita creada correctamente.");
    } catch (error) {
      handleError(error, "No fue posible crear la cita.");
      throw error;
    } finally {
      setSubmitting(false);
    }
  }

  async function handleMarkAsDone(id) {
    try {
      setProcessingAppointmentId(id);
      setErrorMessage("");
      await updateAppointmentStatus(id, "DONE");
      await loadAppointments(selectedStatus);
    } catch (error) {
      handleError(error, "No fue posible marcar la cita como atendida.");
    } finally {
      setProcessingAppointmentId(null);
    }
  }

  async function handleCancelAppointment(id) {
    try {
      setProcessingAppointmentId(id);
      setErrorMessage("");
      await cancelAppointment(id);
      await loadAppointments(selectedStatus);
    } catch (error) {
      handleError(error, "No fue posible cancelar la cita.");
    } finally {
      setProcessingAppointmentId(null);
    }
  }

  function handleError(error, fallbackMessage) {
    const message = error.message || fallbackMessage;
    setErrorMessage(message);
    alert(message);
  }

  return (
    <div className="app-shell">
      <nav className="topbar">
        <div className="brand-block">
          <span className="brand-mark" aria-hidden="true">
            <img src={logoBookitBarber} alt="BookIt Barber" />
          </span>
          <div>
            <strong>BookIt Barber</strong>
            <span>Reserva y gestion</span>
          </div>
        </div>

        <div className="nav-links">
          <a className={!isAppointmentsPage ? "is-active" : ""} href="/">Inicio</a>
          <a className={!isAppointmentsPage ? "is-active" : ""} href="/#servicios">Servicios</a>
          <a className={!isAppointmentsPage ? "is-active" : ""} href="/#reserva">Reservar</a>
          <a className={isAppointmentsPage ? "is-active" : ""} href="/citas">Citas</a>
        </div>
      </nav>

      {!isAppointmentsPage && (
        <header className="page-header">
          <div className="hero-card">
            <div className="hero-copy">
              <p className="eyebrow">BookIt Barber</p>
              <h1>
                Estilo, precision
                <span> y elegancia</span>
              </h1>
              <p className="subtitle">
                Reserva cortes, barba y afeitado en una experiencia de barberia con una estetica mas premium y un flujo claro.
              </p>
              <div className="hero-actions">
                <a className="hero-pill" href="/#reserva">Reserva inmediata</a>
                <a className="hero-pill hero-pill--ghost" href="/citas">Panel de citas</a>
              </div>
            </div>
          </div>

          <div className="hero-highlights">
            <article className="highlight-card">
              <span>01</span>
              <strong>Reservas rapidas</strong>
              <p>Agenda una cita en pocos pasos desde una sola pantalla.</p>
            </article>
            <article className="highlight-card">
              <span>02</span>
              <strong>Servicios premium</strong>
              <p>Catalogo claro para cortes, barba, afeitado y mantenimiento.</p>
            </article>
            <article className="highlight-card">
              <span>03</span>
              <strong>Control de estado</strong>
              <p>Gestiona citas pendientes, atendidas o canceladas sin confusion.</p>
            </article>
            <article className="highlight-card">
              <span>04</span>
              <strong>Operacion simple</strong>
              <p>Todo conectado al backend con un flujo limpio y directo.</p>
            </article>
          </div>
        </header>
      )}

      {errorMessage && <p className="error-banner">{errorMessage}</p>}

      <main className="content-grid">
        {!isAppointmentsPage && (
          <>
            <section className="panel panel-services panel-wide" id="servicios">
              <p className="section-kicker">Nuestros servicios</p>
              <h2>Servicios de barberia</h2>
              <p className="section-note">
                Un catalogo pensado para una barberia moderna, con tiempos y descripciones visibles desde el primer vistazo.
              </p>
              <ServiceList services={services} loading={loadingServices} />
            </section>

            <section className="panel panel-booking panel-wide" id="reserva">
              <div className="booking-layout">
                <div className="booking-copy">
                  <p className="section-kicker">Reserva tu visita</p>
                  <h2>Agendar cita</h2>
                  <p className="section-note">
                    Completa los datos del cliente y selecciona el servicio para confirmar la reserva.
                  </p>
                </div>

                <AppointmentForm
                  services={services}
                  onSubmit={handleCreateAppointment}
                  submitting={submitting}
                />
              </div>
            </section>
          </>
        )}

        {isAppointmentsPage && (
          <section className="panel panel-dark panel-wide" id="citas">
            <div className="panel-header">
              <div>
                <p className="section-kicker">Panel de citas</p>
                <h2>Citas agendadas</h2>
                <p className="section-note">Filtra por estado y gestiona la atencion de cada cliente.</p>
              </div>
              <div className="panel-stats">
                <article className="stat-card stat-card--compact">
                  <span className="stat-label">Servicios</span>
                  <strong>{services.length}</strong>
                </article>
                <article className="stat-card stat-card--compact">
                  <span className="stat-label">Pendientes</span>
                  <strong>{pendingCount}</strong>
                </article>
                <article className="stat-card stat-card--compact">
                  <span className="stat-label">Atendidas</span>
                  <strong>{doneCount}</strong>
                </article>
              </div>
              <StatusFilter
                selectedStatus={selectedStatus}
                onChange={setSelectedStatus}
              />
            </div>

            <AppointmentList
              appointments={appointments}
              loading={loadingAppointments}
              processingAppointmentId={processingAppointmentId}
              onMarkAsDone={handleMarkAsDone}
              onCancel={handleCancelAppointment}
            />
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
