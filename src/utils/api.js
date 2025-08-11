import axios from "axios";

const BASE_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000/api";

export default async function apiRequest(
  method,
  endpoint,
  data = null,
  headers = {}
) {
  try {
    const config = {
      method,
      url: `${BASE_URL}${endpoint}`,
      headers: {
        ...(method !== "DELETE" && { "Content-Type": "application/json" }),
        ...headers,
      },
    };

    // Only attach data if it's not null and method allows it
    if (data && ["POST", "PUT", "PATCH"].includes(method.toUpperCase())) {
      config.data = data;
    }

    const response = await axios(config);
    return response.data;
  } catch (error) {
    throw error;
  }
}
