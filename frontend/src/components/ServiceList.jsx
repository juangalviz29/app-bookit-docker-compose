const serviceVisuals = {
  "Corte clasico": {
    image:
      "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
    label: "Popular",
    tier: "Classic service",
    accent: "from 45.000",
  },
  "Corte y barba": {
    image:
      "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=900&q=80",
    label: "Premium",
    tier: "Gold service",
    accent: "from 60.000",
  },
  "Afeitado premium": {
    image:
      "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=80",
    label: "Top",
    tier: "Premium shave",
    accent: "from 40.000",
  },
  "Perfilado de barba": {
    image:
      "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=80",
    label: "Nuevo",
    tier: "Beard service",
    accent: "from 30.000",
  },
};

function ServiceList({ services, loading }) {
  if (loading) {
    return <p>Cargando servicios...</p>;
  }

  if (services.length === 0) {
    return <p>No hay servicios disponibles.</p>;
  }

  return (
    <div className="service-list">
      {services.map((service) => (
        <article className="service-card service-card--photo" key={service.id}>
          <img
            className="service-photo"
            src={serviceVisuals[service.nombre]?.image}
            alt={service.nombre}
          />

          <div className="service-card__body">
            <div className="service-card__top">
              <div>
                <span className="service-badge">
                  {serviceVisuals[service.nombre]?.label || "Popular"}
                </span>
                <h3>{service.nombre}</h3>
                <p className="service-tier">
                  {serviceVisuals[service.nombre]?.tier || "Barber service"}
                </p>
              </div>

              <div className="service-price">
                <span>Precio desde</span>
                <strong>${service.duracionMinutos}.000</strong>
              </div>
            </div>

            <p>{service.descripcion}</p>

            <div className="service-card__footer">
              <span className="service-duration">{service.duracionMinutos} min</span>
              <a className="service-book-button" href="#reserva">
                Reservar
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ServiceList;
