const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:8080")
  .replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get("content-type") || "";
  const responseData = contentType.includes("application/json")
    ? await response.json()
    : null;

  if (!response.ok) {
    const message =
      responseData?.details?.join(", ") ||
      responseData?.error ||
      "Ocurrio un error en la solicitud.";
    throw new Error(message);
  }

  return responseData;
}

export function getServices() {
  return request("/services");
}

export function getAppointments(status) {
  const query = status ? `?estado=${encodeURIComponent(status)}` : "";
  return request(`/appointments${query}`);
}

export function createAppointment(data) {
  return request("/appointments", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateAppointmentStatus(id, status) {
  return request(`/appointments/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ estado: status }),
  });
}

export function cancelAppointment(id) {
  return request(`/appointments/${id}`, {
    method: "DELETE",
  });
}
