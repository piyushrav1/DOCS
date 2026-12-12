import { HealthResponseSchema, type HealthResponse } from "@cpp-roadmap/shared";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:4000/api/v1";

export async function fetchApiHealth(): Promise<HealthResponse> {
  const response = await fetch(`${API_BASE_URL}/health`, {
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`API health check failed with status ${response.status}`);
  }
  const data: unknown = await response.json();
  return HealthResponseSchema.parse(data);
}
