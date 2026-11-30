import API_URL from "@/lib/api";

export const searchVehicle = async (
  plate: string
) => {
  const response = await fetch(
    `${API_URL}/vehicles/${plate}`
  );

  if (!response.ok) {
    throw new Error(
      "Vehículo no encontrado"
    );
  }

  return response.json();
};

export const getVehicles = async (
  token: string
) => {
  const response = await fetch(
    `${API_URL}/vehicles`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      "Error obteniendo vehículos"
    );
  }

  return response.json();
};

// Marca el vehículo como recontactado (click en el link de WhatsApp).
export const markRecontacted = async (
  id: number,
  token: string
) => {
  const response = await fetch(
    `${API_URL}/vehicles/${id}/recontacto`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      "Error marcando recontacto"
    );
  }

  return response.json();
};

export const createVehicle = async (
  data: any,
  token: string
) => {
  const response = await fetch(
    `${API_URL}/vehicles`,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "application/json",

        Authorization:
          `Bearer ${token}`,
      },

      body: JSON.stringify(data),
    }
  );

  return response.json();
};

export const updateVehicle = async (
  id: number,
  data: any,
  token: string
) => {
  const response = await fetch(
    `${API_URL}/vehicles/${id}`,
    {
      method: "PUT",

      headers: {
        "Content-Type":
          "application/json",

        Authorization:
          `Bearer ${token}`,
      },

      body: JSON.stringify(data),
    }
  );

  return response.json();
};